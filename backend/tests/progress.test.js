const request = require('supertest');

const mockQuery = jest.fn();

jest.mock('pg', () => {
  return {
    Pool: jest.fn(() => ({ query: mockQuery }))
  };
});

const app = require('../src/app');

describe('Shadow Access API', () => {
  beforeEach(() => {
    mockQuery.mockReset();
  });

  it('returns health status', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  it('reports whether optional dungeon assets are available', async () => {
    const response = await request(app).get('/api/game-assets');
    expect(response.status).toBe(200);
    expect(response.body.playerAnimations.running.east).toHaveLength(8);
    expect(response.body.playerAnimations.running.west).toHaveLength(8);
    expect(response.body.playerAnimations.idle.south).toHaveLength(8);
    expect(response.body.playerAnimations.idle.east).toHaveLength(8);
  });

  it('returns latest user progress from GET /api/progress/:username and supports ?track filter', async () => {
    const row = {
      username: 'adam',
      track: 'it',
      security_score: 50,
      best_score: 120,
      max_score: 270,
      completed: false,
      current_screen: 'screen-scenario',
      current_level: 1,
      current_question: 2,
      current_step: 0,
      updated_at: '2026-06-26T00:00:00Z'
    };
    mockQuery.mockResolvedValueOnce({ rowCount: 1, rows: [row] });

    const latestResponse = await request(app).get('/api/progress/adam');
    expect(latestResponse.status).toBe(200);
    expect(latestResponse.body).toEqual(row);
    expect(mockQuery).toHaveBeenCalledWith(
      expect.stringContaining('WHERE username = $1 ORDER BY updated_at DESC LIMIT 1'),
      ['adam']
    );

    mockQuery.mockResolvedValueOnce({ rowCount: 1, rows: [row] });

    const response = await request(app).get('/api/progress/adam?track=it');
    expect(response.status).toBe(200);
    expect(response.body).toEqual(row);
    expect(mockQuery).toHaveBeenCalledWith(
      expect.stringContaining('WHERE username = $1 AND track = $2'),
      ['adam', 'it']
    );
  });

  it('upserts per-track progress via POST /api/progress', async () => {
    const row = {
      username: 'adam',
      track: 'nonIT',
      security_score: 260,
      best_score: 260,
      max_score: 260,
      completed: true,
      current_screen: 'screen-good-final',
      current_level: 3,
      current_question: 5,
      current_step: 2
    };
    mockQuery.mockResolvedValueOnce({ rows: [] });
    mockQuery.mockResolvedValueOnce({ rows: [row] });

    const response = await request(app)
      .post('/api/progress')
      .send({
        username: 'adam',
        security_score: 260,
        completed: true,
        currentScreen: 'screen-good-final',
        track: 'nonIT',
        currentLevel: 3,
        currentQuestion: 5,
        currentStep: 2
      })
      .set('Content-Type', 'application/json');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(row);
    expect(mockQuery).toHaveBeenNthCalledWith(
      1,
      expect.stringContaining('INSERT INTO users'),
      ['adam']
    );
    expect(mockQuery).toHaveBeenNthCalledWith(
      2,
      expect.stringContaining('ON CONFLICT (username, track) DO UPDATE'),
      ['adam', 'nonIT', 260, 260, true, 'screen-good-final', 3, 5, 2]
    );
  });

  it('records answer attempts via POST /api/attempts and rejects invalid payloads', async () => {
    const invalid = await request(app)
      .post('/api/attempts')
      .send({ username: 'adam', choice: 'C', isCorrect: true });
    expect(invalid.status).toBe(400);

    const created = {
      id: 1,
      username: 'adam',
      track: 'it',
      level_index: 0,
      question_index: 1,
      step_index: 2,
      choice: 'A',
      is_correct: false
    };
    mockQuery.mockResolvedValueOnce({ rows: [] });
    mockQuery.mockResolvedValueOnce({ rows: [created] });

    const response = await request(app)
      .post('/api/attempts')
      .send({
        username: 'adam',
        track: 'it',
        levelIndex: 0,
        questionIndex: 1,
        stepIndex: 2,
        choice: 'A',
        isCorrect: false
      });

    expect(response.status).toBe(201);
    expect(response.body).toEqual(created);
    expect(mockQuery).toHaveBeenNthCalledWith(
      1,
      expect.stringContaining('INSERT INTO users'),
      ['adam']
    );
    expect(mockQuery).toHaveBeenNthCalledWith(
      2,
      expect.stringContaining('INSERT INTO answer_attempts'),
      ['adam', 'it', 0, 1, 2, 'A', false]
    );
  });

  it('returns player summary and question stats from SQL views', async () => {
    mockQuery.mockResolvedValueOnce({
      rows: [{ username: 'adam', track: 'nonIT', first_try_accuracy_pct: 80, wrong_attempts: 2 }]
    });
    const usersRes = await request(app).get('/api/users');
    expect(usersRes.status).toBe(200);
    expect(usersRes.body[0].first_try_accuracy_pct).toBe(80);

    mockQuery.mockResolvedValueOnce({
      rows: [{ track: 'nonIT', level_number: 1, question_number: 1, first_try_accuracy_pct: 75 }]
    });
    const statsRes = await request(app).get('/api/question-stats');
    expect(statsRes.status).toBe(200);
    expect(statsRes.body[0].question_number).toBe(1);

    mockQuery.mockResolvedValueOnce({
      rowCount: 1,
      rows: [{ username: 'adam', track: 'nonIT', first_try_correct: 24, decisions_attempted: 26, first_try_accuracy_pct: 92.3, wrong_attempts: 2 }]
    });
    const summaryRes = await request(app).get('/api/summary/adam?track=nonIT');
    expect(summaryRes.status).toBe(200);
    expect(summaryRes.body.first_try_correct).toBe(24);
  });

  it('deletes a user from users table (cascading progress and attempts)', async () => {
    mockQuery.mockResolvedValueOnce({ rowCount: 1, rows: [{ username: 'adam' }] });
    const response = await request(app).delete('/api/users/adam');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ deleted: 'adam' });
    expect(mockQuery).toHaveBeenCalledWith(
      expect.stringContaining('DELETE FROM users WHERE username = $1'),
      ['adam']
    );

    mockQuery.mockResolvedValueOnce({ rowCount: 0, rows: [] });
    const missing = await request(app).delete('/api/users/nieznany');
    expect(missing.status).toBe(404);
  });
});

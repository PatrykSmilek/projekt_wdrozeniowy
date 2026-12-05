const fs = require('fs');
const path = require('path');
const request = require('supertest');

const mockQuery = jest.fn();

jest.mock('pg', () => {
  return {
    Pool: jest.fn(() => ({ query: mockQuery }))
  };
});

const app = require('../src/app');

const TEST_ADMIN_KEY = 'test-admin-secret-key';

describe('Shadow Access API', () => {
  const originalAdminKey = process.env.ADMIN_API_KEY;

  beforeEach(() => {
    mockQuery.mockReset();
    process.env.ADMIN_API_KEY = TEST_ADMIN_KEY;
  });

  afterAll(() => {
    if (originalAdminKey === undefined) {
      delete process.env.ADMIN_API_KEY;
    } else {
      process.env.ADMIN_API_KEY = originalAdminKey;
    }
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

  it('returns latest user progress from GET /api/progress/:username and validates ?track filter', async () => {
    const row = {
      username: 'adam',
      track: 'it',
      run_number: 1,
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

    const invalidTrack = await request(app).get('/api/progress/adam?track=unknown');
    expect(invalidTrack.status).toBe(400);
  });

  it('upserts per-track progress via POST /api/progress and supports resetRun', async () => {
    const row = {
      username: 'adam',
      track: 'nonIT',
      run_number: 2,
      security_score: 0,
      best_score: 260,
      max_score: 260,
      completed: true,
      current_screen: 'screen-modules',
      current_level: 0,
      current_question: 0,
      current_step: 0
    };
    mockQuery.mockResolvedValueOnce({ rows: [] });
    mockQuery.mockResolvedValueOnce({ rows: [row] });

    const response = await request(app)
      .post('/api/progress')
      .send({
        username: 'adam',
        security_score: 0,
        completed: false,
        currentScreen: 'screen-modules',
        track: 'nonIT',
        currentLevel: 0,
        currentQuestion: 0,
        currentStep: 0,
        resetRun: true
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
      ['adam', 'nonIT', 0, 260, false, 'screen-modules', 0, 0, 0, true]
    );
  });

  it('rejects malformed payloads in POST /api/progress', async () => {
    const floatScore = await request(app).post('/api/progress').send({
      username: 'adam',
      security_score: 12.5,
      currentScreen: 'screen-scenario'
    });
    expect(floatScore.status).toBe(400);

    const negativeScore = await request(app).post('/api/progress').send({
      username: 'adam',
      security_score: -10,
      currentScreen: 'screen-scenario'
    });
    expect(negativeScore.status).toBe(400);

    const nonStringUsername = await request(app).post('/api/progress').send({
      username: 12345,
      security_score: 10,
      currentScreen: 'screen-scenario'
    });
    expect(nonStringUsername.status).toBe(400);

    const tooLongUsername = await request(app).post('/api/progress').send({
      username: 'a'.repeat(41),
      security_score: 10,
      currentScreen: 'screen-scenario'
    });
    expect(tooLongUsername.status).toBe(400);

    const invalidScreen = await request(app).post('/api/progress').send({
      username: 'adam',
      security_score: 10,
      currentScreen: 'screen-hacked'
    });
    expect(invalidScreen.status).toBe(400);
  });

  it('records answer attempts via POST /api/attempts with current run_number and rejects invalid payloads', async () => {
    const invalidChoice = await request(app)
      .post('/api/attempts')
      .send({ username: 'adam', choice: 'C', isCorrect: true });
    expect(invalidChoice.status).toBe(400);

    const nonStringUser = await request(app)
      .post('/api/attempts')
      .send({ username: { bad: true }, levelIndex: 0, questionIndex: 0, choice: 'A', isCorrect: true });
    expect(nonStringUser.status).toBe(400);

    const created = {
      id: 1,
      username: 'adam',
      track: 'it',
      run_number: 2,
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
      expect.stringContaining('SELECT run_number FROM user_progress'),
      ['adam', 'it', 0, 1, 2, 'A', false]
    );
  });

  it('protects admin endpoints with ADMIN_API_KEY while keeping player summary accessible', async () => {
    mockQuery.mockResolvedValueOnce({
      rowCount: 1,
      rows: [{ username: 'adam', track: 'nonIT', run_number: 1, first_try_correct: 24, decisions_attempted: 26, first_try_accuracy_pct: 92.3, wrong_attempts: 2 }]
    });
    const summaryRes = await request(app).get('/api/summary/adam?track=nonIT');
    expect(summaryRes.status).toBe(200);
    expect(summaryRes.body.first_try_correct).toBe(24);

    // Brak klucza -> 401
    expect((await request(app).get('/api/users')).status).toBe(401);
    expect((await request(app).get('/api/question-stats')).status).toBe(401);
    expect((await request(app).delete('/api/users/adam')).status).toBe(401);

    // Błędny klucz -> 401
    expect(
      (await request(app).get('/api/users').set('X-Admin-Key', 'zly-klucz')).status
    ).toBe(401);

    // Brak skonfigurowanego ADMIN_API_KEY na serwerze -> 503
    delete process.env.ADMIN_API_KEY;
    expect((await request(app).get('/api/users')).status).toBe(503);
    process.env.ADMIN_API_KEY = TEST_ADMIN_KEY;

    // Poprawny klucz (X-Admin-Key oraz Bearer) -> 200
    mockQuery.mockResolvedValueOnce({
      rows: [{ username: 'adam', track: 'nonIT', first_try_accuracy_pct: 80, wrong_attempts: 2 }]
    });
    const usersRes = await request(app)
      .get('/api/users')
      .set('X-Admin-Key', TEST_ADMIN_KEY);
    expect(usersRes.status).toBe(200);
    expect(usersRes.body[0].first_try_accuracy_pct).toBe(80);

    mockQuery.mockResolvedValueOnce({
      rows: [{ track: 'nonIT', level_number: 1, question_number: 1, first_try_accuracy_pct: 75 }]
    });
    const statsRes = await request(app)
      .get('/api/question-stats')
      .set('Authorization', `Bearer ${TEST_ADMIN_KEY}`);
    expect(statsRes.status).toBe(200);
    expect(statsRes.body[0].question_number).toBe(1);
  });

  it('deletes a user from users table when authorized as admin', async () => {
    mockQuery.mockResolvedValueOnce({ rowCount: 1, rows: [{ username: 'adam' }] });
    const response = await request(app)
      .delete('/api/users/adam')
      .set('X-Admin-Key', TEST_ADMIN_KEY);
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ deleted: 'adam' });
    expect(mockQuery).toHaveBeenCalledWith(
      expect.stringContaining('DELETE FROM users WHERE username = $1'),
      ['adam']
    );

    mockQuery.mockResolvedValueOnce({ rowCount: 0, rows: [] });
    const missing = await request(app)
      .delete('/api/users/nieznany')
      .set('X-Admin-Key', TEST_ADMIN_KEY);
    expect(missing.status).toBe(404);
  });

  it('defines run-aware views and cascading foreign keys in init.sql', () => {
    const sqlPath = path.join(__dirname, '..', 'db', 'init.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');

    expect(sql).toContain('REFERENCES users(username) ON DELETE CASCADE');
    expect(sql).toContain('run_number INTEGER NOT NULL DEFAULT 1');
    expect(sql).toContain('ON d.username = p.username AND d.track = p.track AND d.run_number = p.run_number');
    expect(sql).toContain('CREATE VIEW v_question_stats AS');
  });
});

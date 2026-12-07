const request = require('supertest');

const mockQuery = jest.fn();

jest.mock('pg', () => {
  return {
    Pool: jest.fn(() => ({ query: mockQuery }))
  };
});

const app = require('../src/app');

const TEST_ADMIN_KEY = 'test-admin-secret-key';

describe('Shadow Access API (HTTP contract, validation, auth & error handling)', () => {
  const originalAdminKey = process.env.ADMIN_API_KEY;
  const originalCorsOrigin = process.env.CORS_ORIGIN;
  const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

  beforeEach(() => {
    mockQuery.mockReset();
    process.env.ADMIN_API_KEY = TEST_ADMIN_KEY;
  });

  afterAll(() => {
    errorSpy.mockRestore();
    if (originalAdminKey === undefined) {
      delete process.env.ADMIN_API_KEY;
    } else {
      process.env.ADMIN_API_KEY = originalAdminKey;
    }
    if (originalCorsOrigin === undefined) {
      delete process.env.CORS_ORIGIN;
    } else {
      process.env.CORS_ORIGIN = originalCorsOrigin;
    }
  });

  it('returns health status and serves static index.html', async () => {
    const response = await request(app).get('/api/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });

    const rootRes = await request(app).get('/');
    expect(rootRes.status).toBe(200);
    expect(rootRes.headers['content-type']).toMatch(/html/);
    expect(rootRes.text).toContain('Shadow Access');
  });

  it('reports whether optional dungeon assets are available', async () => {
    const response = await request(app).get('/api/game-assets');
    expect(response.status).toBe(200);
    expect(response.body.playerAnimations.running.east).toHaveLength(8);
    expect(response.body.playerAnimations.running.west).toHaveLength(8);
    expect(response.body.playerAnimations.idle.south).toHaveLength(8);
    expect(response.body.playerAnimations.idle.east).toHaveLength(8);
  });

  it('enforces CORS whitelist and 16kb JSON body size limit', async () => {
    // Domyślnie bez CORS_ORIGIN brak nagłówka Access-Control-Allow-Origin
    const defaultCors = await request(app)
      .get('/api/health')
      .set('Origin', 'https://evil.example.com');
    expect(defaultCors.headers['access-control-allow-origin']).toBeUndefined();

    // Z ustawionym CORS_ORIGIN przepuszcza wyłącznie wskazane domeny
    let configuredApp;
    jest.isolateModules(() => {
      process.env.CORS_ORIGIN = 'https://app.seargin.example, https://training.example';
      configuredApp = require('../src/app');
    });

    const allowedCors = await request(configuredApp)
      .get('/api/health')
      .set('Origin', 'https://training.example');
    expect(allowedCors.headers['access-control-allow-origin']).toBe('https://training.example');

    const blockedCors = await request(configuredApp)
      .get('/api/health')
      .set('Origin', 'https://untrusted.example');
    expect(blockedCors.headers['access-control-allow-origin']).toBeUndefined();

    // Przekroczenie limitu 16kb zwraca 413 Payload Too Large
    const oversized = await request(app)
      .post('/api/progress')
      .send({
        username: 'adam',
        security_score: 10,
        currentScreen: 'screen-scenario',
        padding: 'x'.repeat(20 * 1024)
      });
    expect(oversized.status).toBe(413);
  });

  it('returns latest user progress from GET /api/progress/:username, handles UTF-8 names, 404s, and validates ?track', async () => {
    const row = {
      username: 'żółć-łukasz',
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

    const latestResponse = await request(app).get(
      `/api/progress/${encodeURIComponent('  żółć-łukasz  ')}`
    );
    expect(latestResponse.status).toBe(200);
    expect(latestResponse.body).toEqual(row);
    expect(mockQuery).toHaveBeenCalledWith(
      expect.stringContaining('WHERE username = $1 ORDER BY updated_at DESC LIMIT 1'),
      ['żółć-łukasz']
    );

    mockQuery.mockResolvedValueOnce({ rowCount: 1, rows: [row] });
    const response = await request(app).get('/api/progress/adam?track=it');
    expect(response.status).toBe(200);
    expect(mockQuery).toHaveBeenCalledWith(
      expect.stringContaining('WHERE username = $1 AND track = $2'),
      ['adam', 'it']
    );

    mockQuery.mockResolvedValueOnce({ rowCount: 0, rows: [] });
    const missingUser = await request(app).get('/api/progress/nieistniejacy?track=nonIT');
    expect(missingUser.status).toBe(404);

    const whitespaceUser = await request(app).get(`/api/progress/${encodeURIComponent('   ')}`);
    expect(whitespaceUser.status).toBe(400);

    const invalidTrack = await request(app).get('/api/progress/adam?track=unknown');
    expect(invalidTrack.status).toBe(400);
  });

  it('upserts per-track progress via POST /api/progress, trims username, and supports resetRun', async () => {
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
        username: '  adam  ',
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

  it('rejects malformed or out-of-bounds payloads in POST /api/progress', async () => {
    const badPayloads = [
      { username: 'adam', security_score: 12.5, currentScreen: 'screen-scenario' },
      { username: 'adam', security_score: -10, currentScreen: 'screen-scenario' },
      { username: 'adam', security_score: 10001, currentScreen: 'screen-scenario' },
      { username: 12345, security_score: 10, currentScreen: 'screen-scenario' },
      { username: '   ', security_score: 10, currentScreen: 'screen-scenario' },
      { username: 'a'.repeat(41), security_score: 10, currentScreen: 'screen-scenario' },
      { username: 'adam', security_score: 10, currentScreen: 'screen-hacked' },
      { username: 'adam', security_score: 10, currentScreen: 'screen-scenario', track: 'devops' }
    ];

    for (const payload of badPayloads) {
      const res = await request(app).post('/api/progress').send(payload);
      expect(res.status).toBe(400);
    }
    expect(mockQuery).not.toHaveBeenCalled();
  });

  it('records answer attempts via POST /api/attempts with current run_number and rejects invalid payloads', async () => {
    const invalidAttempts = [
      { username: 'adam', levelIndex: 0, questionIndex: 0, choice: 'C', isCorrect: true },
      { username: { bad: true }, levelIndex: 0, questionIndex: 0, choice: 'A', isCorrect: true },
      { username: 'adam', levelIndex: -1, questionIndex: 0, choice: 'A', isCorrect: true },
      { username: 'adam', levelIndex: 0, questionIndex: 101, choice: 'A', isCorrect: true },
      { username: 'adam', levelIndex: 0, questionIndex: 0, stepIndex: -2, choice: 'A', isCorrect: true },
      { username: 'adam', levelIndex: 0, questionIndex: 0, choice: 'A', isCorrect: 'yes' },
      { username: 'adam', track: 'bad', levelIndex: 0, questionIndex: 0, choice: 'A', isCorrect: true }
    ];

    for (const payload of invalidAttempts) {
      const res = await request(app).post('/api/attempts').send(payload);
      expect(res.status).toBe(400);
    }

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

  it('protects admin endpoints with ADMIN_API_KEY while keeping player summary accessible and validated', async () => {
    mockQuery.mockResolvedValueOnce({
      rowCount: 1,
      rows: [{ username: 'adam', track: 'nonIT', run_number: 1, first_try_correct: 24, decisions_attempted: 26, first_try_accuracy_pct: 92.3, wrong_attempts: 2 }]
    });
    const summaryRes = await request(app).get('/api/summary/adam?track=nonIT');
    expect(summaryRes.status).toBe(200);
    expect(summaryRes.body.first_try_correct).toBe(24);

    expect((await request(app).get('/api/summary/adam?track=invalid')).status).toBe(400);
    mockQuery.mockResolvedValueOnce({ rowCount: 0, rows: [] });
    expect((await request(app).get('/api/summary/brak?track=it')).status).toBe(404);

    // Brak klucza -> 401
    expect((await request(app).get('/api/users')).status).toBe(401);
    expect((await request(app).get('/api/question-stats')).status).toBe(401);
    expect((await request(app).delete('/api/users/adam')).status).toBe(401);

    // Błędny klucz (różna długość oraz ta sama długość w timingSafeEqual) -> 401
    expect((await request(app).get('/api/users').set('X-Admin-Key', 'zly')).status).toBe(401);
    expect(
      (await request(app).get('/api/users').set('X-Admin-Key', 'x'.repeat(TEST_ADMIN_KEY.length))).status
    ).toBe(401);

    // Brak skonfigurowanego ADMIN_API_KEY na serwerze -> 503 (fail-closed)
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

    mockQuery.mockResolvedValueOnce({ rowCount: 0, rows: [] });
    const missing = await request(app)
      .delete('/api/users/nieznany')
      .set('X-Admin-Key', TEST_ADMIN_KEY);
    expect(missing.status).toBe(404);

    const invalidName = await request(app)
      .delete(`/api/users/${encodeURIComponent('   ')}`)
      .set('X-Admin-Key', TEST_ADMIN_KEY);
    expect(invalidName.status).toBe(400);
  });

  it('masks internal database errors with generic 500 responses without leaking SQL details', async () => {
    const dbFailure = new Error('FATAL: password authentication failed for user "shadow"');

    mockQuery.mockRejectedValueOnce(dbFailure);
    const getProgressErr = await request(app).get('/api/progress/adam');
    expect(getProgressErr.status).toBe(500);
    expect(getProgressErr.body).toEqual({ error: 'Błąd serwera' });

    mockQuery.mockRejectedValueOnce(dbFailure);
    const postProgressErr = await request(app)
      .post('/api/progress')
      .send({ username: 'adam', security_score: 10, currentScreen: 'screen-scenario' });
    expect(postProgressErr.status).toBe(500);
    expect(postProgressErr.body).toEqual({ error: 'Błąd serwera' });

    mockQuery.mockRejectedValueOnce(dbFailure);
    const postAttemptErr = await request(app)
      .post('/api/attempts')
      .send({ username: 'adam', levelIndex: 0, questionIndex: 0, choice: 'A', isCorrect: true });
    expect(postAttemptErr.status).toBe(500);
    expect(postAttemptErr.body).toEqual({ error: 'Błąd serwera' });

    mockQuery.mockRejectedValueOnce(dbFailure);
    const usersErr = await request(app).get('/api/users').set('X-Admin-Key', TEST_ADMIN_KEY);
    expect(usersErr.status).toBe(500);
    expect(usersErr.body).toEqual({ error: 'Błąd serwera' });
  });
});

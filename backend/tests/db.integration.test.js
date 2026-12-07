const request = require('supertest');
const { ensureTestDatabase } = require('./helpers/testDb');

const shouldRunDbTests =
  process.argv.some(arg => arg.includes('db.integration')) ||
  Boolean(process.env.TEST_DATABASE_URL) ||
  process.env.REQUIRE_DB_TESTS === '1';

const describeDb = shouldRunDbTests ? describe : describe.skip;

describeDb('PostgreSQL Integration: schema, UPSERT rules, analytical views & cascades', () => {
  const TEST_ADMIN_KEY = 'integration-admin-secret';
  const originalAdminKey = process.env.ADMIN_API_KEY;
  const originalDbUrl = process.env.DATABASE_URL;

  let pool;
  let ensureSchema;
  let app;
  let cleanupTestDb;

  beforeAll(async () => {
    const testDb = await ensureTestDatabase();
    cleanupTestDb = testDb.cleanup;
    process.env.DATABASE_URL = testDb.connectionString;
    process.env.ADMIN_API_KEY = TEST_ADMIN_KEY;

    jest.resetModules();
    ({ pool, ensureSchema } = require('../src/db'));
    app = require('../src/app');

    await ensureSchema();
  }, 30000);

  beforeEach(async () => {
    await pool.query('TRUNCATE TABLE answer_attempts, user_progress, users RESTART IDENTITY CASCADE');
  });

  afterAll(async () => {
    if (pool) {
      await pool.end();
    }
    if (cleanupTestDb) {
      await cleanupTestDb();
    }
    if (originalAdminKey === undefined) delete process.env.ADMIN_API_KEY;
    else process.env.ADMIN_API_KEY = originalAdminKey;

    if (originalDbUrl === undefined) delete process.env.DATABASE_URL;
    else process.env.DATABASE_URL = originalDbUrl;
  });

  it('executes ensureSchema() idempotently without errors on an already-migrated database', async () => {
    await expect(ensureSchema()).resolves.toBeUndefined();

    const tables = await pool.query(
      `SELECT table_name
       FROM information_schema.tables
       WHERE table_schema = 'public'
       ORDER BY table_name`
    );
    const names = tables.rows.map(r => r.table_name);
    expect(names).toEqual(
      expect.arrayContaining([
        'answer_attempts',
        'user_progress',
        'users',
        'v_player_summary',
        'v_question_stats'
      ])
    );
  });

  it('isolates nonIT and IT tracks per user, preserves GREATEST(best_score) and COALESCE(completed_at)', async () => {
    // 1. Zapis ukończonej ścieżki nonIT z wynikiem 260
    const firstSave = await request(app).post('/api/progress').send({
      username: 'anna',
      track: 'nonIT',
      security_score: 260,
      maxScore: 260,
      completed: true,
      currentScreen: 'screen-complete',
      currentLevel: 3,
      currentQuestion: 5,
      currentStep: 2
    });
    expect(firstSave.status).toBe(200);
    expect(firstSave.body.best_score).toBe(260);
    expect(firstSave.body.completed).toBe(true);
    expect(firstSave.body.completed_at).toBeTruthy();
    const firstCompletedAt = firstSave.body.completed_at;

    // 2. Osobny zapis ścieżki IT dla tej samej użytkowniczki
    const itSave = await request(app).post('/api/progress').send({
      username: 'anna',
      track: 'it',
      security_score: 90,
      maxScore: 270,
      completed: false,
      currentScreen: 'screen-scenario',
      currentLevel: 1,
      currentQuestion: 0,
      currentStep: 0
    });
    expect(itSave.status).toBe(200);
    expect(itSave.body.track).toBe('it');
    expect(itSave.body.security_score).toBe(90);

    // 3. Drugi zapis nonIT z niższym bieżącym wynikiem (np. po restarcie = 40 pkt):
    // best_score pozostaje 260, a pierwotne completed_at nie zostaje nadpisane
    const lowerSave = await request(app).post('/api/progress').send({
      username: 'anna',
      track: 'nonIT',
      security_score: 40,
      maxScore: 260,
      completed: false,
      currentScreen: 'screen-scenario',
      currentLevel: 0,
      currentQuestion: 4,
      currentStep: 0,
      resetRun: true
    });
    expect(lowerSave.status).toBe(200);
    expect(lowerSave.body.run_number).toBe(2);
    expect(lowerSave.body.security_score).toBe(40);
    expect(lowerSave.body.best_score).toBe(260);
    expect(lowerSave.body.completed_at).toBe(firstCompletedAt);

    // 4. Pobranie obu ścieżek oraz ostatnio zaktualizowanej ścieżki
    const getNonIt = await request(app).get('/api/progress/anna?track=nonIT');
    const getIt = await request(app).get('/api/progress/anna?track=it');
    const getLatest = await request(app).get('/api/progress/anna');

    expect(getNonIt.body.security_score).toBe(40);
    expect(getIt.body.security_score).toBe(90);
    expect(getLatest.body.track).toBe('nonIT');
  });

  it('calculates v_player_summary first-try accuracy and isolates attempts across run_number resets', async () => {
    await request(app).post('/api/progress').send({
      username: 'bartek',
      track: 'nonIT',
      security_score: 0,
      currentScreen: 'screen-scenario'
    });

    // Pytanie 0: dwie błędne próby i dopiero trzecia poprawna -> brak trafienia za 1. razem
    await request(app).post('/api/attempts').send({
      username: 'bartek', track: 'nonIT', levelIndex: 0, questionIndex: 0, stepIndex: 0, choice: 'A', isCorrect: false
    });
    await request(app).post('/api/attempts').send({
      username: 'bartek', track: 'nonIT', levelIndex: 0, questionIndex: 0, stepIndex: 0, choice: 'A', isCorrect: false
    });
    await request(app).post('/api/attempts').send({
      username: 'bartek', track: 'nonIT', levelIndex: 0, questionIndex: 0, stepIndex: 0, choice: 'B', isCorrect: true
    });

    // Pytanie 1: od razu poprawna odpowiedź -> trafienie za 1. razem
    await request(app).post('/api/attempts').send({
      username: 'bartek', track: 'nonIT', levelIndex: 0, questionIndex: 1, stepIndex: 0, choice: 'A', isCorrect: true
    });

    await request(app).post('/api/progress').send({
      username: 'bartek',
      track: 'nonIT',
      security_score: 20,
      currentScreen: 'screen-scenario',
      currentLevel: 0,
      currentQuestion: 2
    });

    // Weryfikacja v_player_summary w podejściu nr 1: 1/2 trafień za 1. razem = 50%, 2 błędy, 4 próby łącznie
    const run1Summary = await request(app).get('/api/summary/bartek?track=nonIT');
    expect(run1Summary.status).toBe(200);
    expect(run1Summary.body).toMatchObject({
      username: 'bartek',
      track: 'nonIT',
      run_number: 1,
      security_score: 20,
      best_score: 20,
      decisions_attempted: 2,
      first_try_correct: 1,
      first_try_accuracy_pct: 50,
      wrong_attempts: 2,
      total_attempts: 4
    });

    // Restart ścieżki (resetRun: true) -> run_number = 2, wyzerowane statystyki bieżącego podejścia
    await request(app).post('/api/progress').send({
      username: 'bartek',
      track: 'nonIT',
      security_score: 0,
      currentScreen: 'screen-modules',
      resetRun: true
    });

    const resetSummary = await request(app).get('/api/summary/bartek?track=nonIT');
    expect(resetSummary.body).toMatchObject({
      run_number: 2,
      security_score: 0,
      best_score: 20,
      decisions_attempted: 0,
      first_try_correct: 0,
      first_try_accuracy_pct: 0,
      wrong_attempts: 0,
      total_attempts: 0
    });

    // W podejściu nr 2 gracz trafia pytanie 0 za pierwszym razem -> 100% skuteczności w run 2
    await request(app).post('/api/attempts').send({
      username: 'bartek', track: 'nonIT', levelIndex: 0, questionIndex: 0, stepIndex: 0, choice: 'B', isCorrect: true
    });

    const run2Summary = await request(app).get('/api/summary/bartek?track=nonIT');
    expect(run2Summary.body).toMatchObject({
      run_number: 2,
      decisions_attempted: 1,
      first_try_correct: 1,
      first_try_accuracy_pct: 100,
      wrong_attempts: 0,
      total_attempts: 1
    });
  });

  it('aggregates cross-player question difficulty in v_question_stats without replay inflation', async () => {
    // Gracz 1 myli się za 1. razem na kroku (0, 0, 0), potem poprawia, a w 2. podejściu trafia od razu
    await request(app).post('/api/progress').send({
      username: 'gracz1', track: 'it', security_score: 10, currentScreen: 'screen-scenario'
    });
    await request(app).post('/api/attempts').send({
      username: 'gracz1', track: 'it', levelIndex: 0, questionIndex: 0, stepIndex: 0, choice: 'B', isCorrect: false
    });
    await request(app).post('/api/attempts').send({
      username: 'gracz1', track: 'it', levelIndex: 0, questionIndex: 0, stepIndex: 0, choice: 'A', isCorrect: true
    });
    await request(app).post('/api/progress').send({
      username: 'gracz1', track: 'it', security_score: 0, currentScreen: 'screen-modules', resetRun: true
    });
    await request(app).post('/api/attempts').send({
      username: 'gracz1', track: 'it', levelIndex: 0, questionIndex: 0, stepIndex: 0, choice: 'A', isCorrect: true
    });

    // Gracz 2 trafia ten sam krok (0, 0, 0) od razu za 1. razem
    await request(app).post('/api/attempts').send({
      username: 'gracz2', track: 'it', levelIndex: 0, questionIndex: 0, stepIndex: 0, choice: 'A', isCorrect: true
    });

    const statsRes = await request(app)
      .get('/api/question-stats')
      .set('X-Admin-Key', TEST_ADMIN_KEY);

    expect(statsRes.status).toBe(200);
    expect(statsRes.body).toHaveLength(1);
    expect(statsRes.body[0]).toEqual({
      track: 'it',
      level_number: 1,
      question_number: 1,
      step_number: 1,
      players_count: 2,
      first_try_correct: 1,
      first_try_accuracy_pct: 50,
      wrong_attempts: 1,
      total_attempts: 4
    });
  });

  it('auto-creates users row on first attempt and cascades DELETE /api/users/:username to all tables', async () => {
    // Próba wysłana zanim powstał wiersz w user_progress -> run_number domyślnie = 1
    const attemptRes = await request(app).post('/api/attempts').send({
      username: 'celina',
      track: 'nonIT',
      levelIndex: 0,
      questionIndex: 0,
      stepIndex: 0,
      choice: 'B',
      isCorrect: true
    });
    expect(attemptRes.status).toBe(201);
    expect(attemptRes.body.run_number).toBe(1);

    await request(app).post('/api/progress').send({
      username: 'celina',
      track: 'nonIT',
      security_score: 10,
      currentScreen: 'screen-good'
    });
    await request(app).post('/api/progress').send({
      username: 'celina',
      track: 'it',
      security_score: 20,
      currentScreen: 'screen-scenario'
    });

    const delRes = await request(app)
      .delete('/api/users/celina')
      .set('X-Admin-Key', TEST_ADMIN_KEY);
    expect(delRes.status).toBe(200);
    expect(delRes.body).toEqual({ deleted: 'celina' });

    const remainingProgress = await pool.query('SELECT COUNT(*)::INT AS cnt FROM user_progress WHERE username = $1', ['celina']);
    const remainingAttempts = await pool.query('SELECT COUNT(*)::INT AS cnt FROM answer_attempts WHERE username = $1', ['celina']);
    expect(remainingProgress.rows[0].cnt).toBe(0);
    expect(remainingAttempts.rows[0].cnt).toBe(0);
  });

  it('handles concurrent progress and attempt writes for a new user without unique-key violations', async () => {
    const requests = [
      request(app).post('/api/progress').send({
        username: 'wyscig',
        track: 'nonIT',
        security_score: 10,
        currentScreen: 'screen-good'
      }),
      request(app).post('/api/attempts').send({
        username: 'wyscig',
        track: 'nonIT',
        levelIndex: 0,
        questionIndex: 0,
        stepIndex: 0,
        choice: 'B',
        isCorrect: true
      }),
      request(app).post('/api/attempts').send({
        username: 'wyscig',
        track: 'nonIT',
        levelIndex: 0,
        questionIndex: 1,
        stepIndex: 0,
        choice: 'A',
        isCorrect: true
      }),
      request(app).post('/api/progress').send({
        username: 'wyscig',
        track: 'it',
        security_score: 10,
        currentScreen: 'screen-good'
      })
    ];

    const responses = await Promise.all(requests);
    for (const res of responses) {
      expect([200, 201]).toContain(res.status);
    }

    const usersCount = await pool.query('SELECT COUNT(*)::INT AS cnt FROM users WHERE username = $1', ['wyscig']);
    const attemptsCount = await pool.query('SELECT COUNT(*)::INT AS cnt FROM answer_attempts WHERE username = $1', ['wyscig']);
    expect(usersCount.rows[0].cnt).toBe(1);
    expect(attemptsCount.rows[0].cnt).toBe(2);
  });
});

const { resolveDbConfig } = require('./helpers/testDb');

const shouldRunSmoke =
  process.argv.some(arg => arg.includes('docker.smoke')) ||
  process.env.RUN_DOCKER_SMOKE === '1';
const describeSmoke = shouldRunSmoke ? describe : describe.skip;

describeSmoke('Docker Compose Deployment Smoke Test (containerized app + db)', () => {
  const config = resolveDbConfig();
  const baseUrl = process.env.SMOKE_BASE_URL || `http://127.0.0.1:${config.appPort}`;
  const adminKey = config.adminKey;
  const smokeUser = `__smoke_${Date.now()}`;

  function smokeFetch(pathname, options = {}) {
    return fetch(`${baseUrl}${pathname}`, {
      ...options,
      headers: {
        Connection: 'close',
        ...(options.headers || {})
      }
    });
  }

  async function waitForHealth(timeoutMs = 15000) {
    const deadline = Date.now() + timeoutMs;
    let lastError = null;
    while (Date.now() < deadline) {
      try {
        const res = await smokeFetch('/api/health');
        if (res.ok) {
          return await res.json();
        }
      } catch (err) {
        if (err?.cause?.code === 'EACCES') throw err;
        lastError = err;
      }
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    throw new Error(
      `Kontener aplikacji pod ${baseUrl}/api/health nie odpowiedział w czasie ${timeoutMs}ms (${lastError?.message || 'HTTP error'})`
    );
  }

  afterAll(async () => {
    if (!adminKey) return;
    try {
      await smokeFetch(`/api/users/${encodeURIComponent(smokeUser)}`, {
        method: 'DELETE',
        headers: { 'X-Admin-Key': adminKey }
      });
    } catch (_) {
      // ignoruj błąd sprzątania, jeśli kontener nie wstał
    }
  });

  it('serves /api/health, static frontend from container ./public, and all 32 sprite assets', async () => {
    const health = await waitForHealth();
    expect(health).toEqual({ status: 'ok' });

    const indexRes = await smokeFetch('/');
    expect(indexRes.status).toBe(200);
    const html = await indexRes.text();
    expect(html).toContain('<script type="module" src="js/main.js"></script>');

    const jsRes = await smokeFetch('/js/main.js');
    expect(jsRes.status).toBe(200);
    expect(jsRes.headers.get('content-type')).toMatch(/javascript/);

    const cssRes = await smokeFetch('/css/style.css');
    expect(cssRes.status).toBe(200);
    expect(cssRes.headers.get('content-type')).toMatch(/css/);

    const assetsRes = await smokeFetch('/api/game-assets');
    expect(assetsRes.status).toBe(200);
    const assets = await assetsRes.json();
    expect(assets.playerAnimations.running.east).toHaveLength(8);
    expect(assets.playerAnimations.running.west).toHaveLength(8);
    expect(assets.playerAnimations.idle.south).toHaveLength(8);
    expect(assets.playerAnimations.idle.east).toHaveLength(8);
  }, 20000);

  it('persists progress & attempts to containerized Postgres, computes v_player_summary, and enforces X-Admin-Key', async () => {
    const progressRes = await smokeFetch('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: smokeUser,
        track: 'nonIT',
        security_score: 10,
        maxScore: 260,
        completed: false,
        currentScreen: 'screen-good',
        currentLevel: 0,
        currentQuestion: 0,
        currentStep: 0
      })
    });
    expect(progressRes.status).toBe(200);

    const attemptRes = await smokeFetch('/api/attempts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: smokeUser,
        track: 'nonIT',
        levelIndex: 0,
        questionIndex: 0,
        stepIndex: 0,
        choice: 'B',
        isCorrect: true
      })
    });
    expect(attemptRes.status).toBe(201);

    const summaryRes = await smokeFetch(
      `/api/summary/${encodeURIComponent(smokeUser)}?track=nonIT`
    );
    expect(summaryRes.status).toBe(200);
    const summary = await summaryRes.json();
    expect(summary).toMatchObject({
      username: smokeUser,
      track: 'nonIT',
      security_score: 10,
      decisions_attempted: 1,
      first_try_correct: 1,
      first_try_accuracy_pct: 100,
      wrong_attempts: 0
    });

    const unauthUsers = await smokeFetch('/api/users');
    expect(unauthUsers.status).toBe(401);

    const authUsers = await smokeFetch('/api/users', {
      headers: { 'X-Admin-Key': adminKey }
    });
    expect(authUsers.status).toBe(200);

    const deleteRes = await smokeFetch(`/api/users/${encodeURIComponent(smokeUser)}`, {
      method: 'DELETE',
      headers: { 'X-Admin-Key': adminKey }
    });
    expect(deleteRes.status).toBe(200);
    expect(await deleteRes.json()).toEqual({ deleted: smokeUser });
  });
});

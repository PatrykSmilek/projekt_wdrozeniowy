const { ensureTestDatabase } = require('../tests/helpers/testDb');

async function bootTestServer() {
  const testDb = await ensureTestDatabase();
  process.env.DATABASE_URL = testDb.connectionString;
  process.env.PORT = process.env.E2E_PORT || '3100';
  process.env.ADMIN_API_KEY = process.env.E2E_ADMIN_KEY || 'e2e-admin-secret-key';

  const { pool } = require('../src/db');
  const { start } = require('../src/server');

  await start();
  await pool.query('TRUNCATE TABLE answer_attempts, user_progress, users RESTART IDENTITY CASCADE');

  const shutdown = async () => {
    try {
      await pool.end();
      await testDb.cleanup();
    } catch (_) {
      // ignoruj błędy zamykania
    }
    process.exit(0);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

bootTestServer().catch(err => {
  console.error('Nie udało się uruchomić serwera testowego E2E:', err);
  process.exit(1);
});

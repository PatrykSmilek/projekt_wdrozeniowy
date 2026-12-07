const fs = require('fs');
const net = require('net');
const path = require('path');
const { Client } = require('pg');
const dotenv = require('dotenv');

const ROOT_ENV_PATH = path.resolve(__dirname, '..', '..', '..', '.env');
const TEST_DB_NAME = 'shadow_access_test';

function readRootEnv() {
  if (!fs.existsSync(ROOT_ENV_PATH)) {
    return {};
  }
  return dotenv.parse(fs.readFileSync(ROOT_ENV_PATH, 'utf8'));
}

function resolveDbConfig() {
  const fileEnv = readRootEnv();
  const adminKey = process.env.ADMIN_API_KEY || fileEnv.ADMIN_API_KEY || 'test-admin-key';
  const appPort = process.env.APP_PORT || fileEnv.APP_PORT || '3000';

  if (process.env.TEST_DATABASE_URL) {
    return {
      explicitTestUrl: process.env.TEST_DATABASE_URL,
      testDatabaseUrl: process.env.TEST_DATABASE_URL,
      adminDatabaseUrl: null,
      adminKey,
      appPort
    };
  }

  const user = process.env.POSTGRES_USER || fileEnv.POSTGRES_USER || 'shadow';
  const password = process.env.POSTGRES_PASSWORD || fileEnv.POSTGRES_PASSWORD;
  const host = process.env.POSTGRES_HOST || fileEnv.POSTGRES_HOST || '127.0.0.1';
  const port = process.env.POSTGRES_PORT || fileEnv.POSTGRES_PORT || '5432';
  const baseDb = process.env.POSTGRES_DB || fileEnv.POSTGRES_DB || 'shadow_access';

  if (!password) {
    return {
      explicitTestUrl: null,
      testDatabaseUrl: null,
      adminDatabaseUrl: null,
      adminKey,
      appPort
    };
  }

  const credentials = `${encodeURIComponent(user)}:${encodeURIComponent(password)}`;
  return {
    explicitTestUrl: null,
    testDatabaseUrl: `postgres://${credentials}@${host}:${port}/${TEST_DB_NAME}`,
    adminDatabaseUrl: `postgres://${credentials}@${host}:${port}/${encodeURIComponent(baseDb)}`,
    adminKey,
    appPort
  };
}

function findFreeLocalPort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const { port } = srv.address();
      srv.close(() => resolve(port));
    });
  });
}

async function startEmbeddedPostgres() {
  const { PGlite } = require('@electric-sql/pglite');
  const { PGLiteSocketServer } = require('@electric-sql/pglite-socket');

  const db = await PGlite.create();
  const port = await findFreeLocalPort();
  const socketServer = new PGLiteSocketServer({
    db,
    host: '127.0.0.1',
    port,
    maxConnections: 20
  });
  await socketServer.start();

  return {
    connectionString: `postgres://postgres:postgres@127.0.0.1:${port}/postgres`,
    mode: 'pglite',
    cleanup: async () => {
      await socketServer.stop();
      await db.close();
    }
  };
}

/**
 * Zwraca połączenie do testowej bazy PostgreSQL:
 * 1) Jeśli podano TEST_DATABASE_URL -> łączy bezpośrednio ze wskazaną bazą.
 * 2) Jeśli działa zewnętrzny kontener/serwer PostgreSQL (np. z docker compose) -> tworzy/używa bazy `shadow_access_test`.
 * 3) W przeciwnym razie uruchamia wbudowany silnik PostgreSQL WASM (PGlite + protokół wire TCP dla `pg.Pool`).
 */
async function ensureTestDatabase() {
  const config = resolveDbConfig();

  if (config.explicitTestUrl) {
    return {
      connectionString: config.explicitTestUrl,
      mode: 'external-url',
      cleanup: async () => {}
    };
  }

  if (config.adminDatabaseUrl) {
    const adminClient = new Client({
      connectionString: config.adminDatabaseUrl,
      connectionTimeoutMillis: 1500
    });
    try {
      await adminClient.connect();
      const exists = await adminClient.query(
        'SELECT 1 FROM pg_database WHERE datname = $1',
        [TEST_DB_NAME]
      );
      if (exists.rowCount === 0) {
        await adminClient.query(`CREATE DATABASE ${TEST_DB_NAME}`);
      }
      await adminClient.end();
      return {
        connectionString: config.testDatabaseUrl,
        mode: 'external-postgres',
        cleanup: async () => {}
      };
    } catch (_) {
      try {
        await adminClient.end();
      } catch (__) {
        // ignoruj błąd zamykania nieudanego połączenia
      }
    }
  }

  return startEmbeddedPostgres();
}

module.exports = {
  TEST_DB_NAME,
  readRootEnv,
  resolveDbConfig,
  ensureTestDatabase
};

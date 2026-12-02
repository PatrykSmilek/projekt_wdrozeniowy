const { Pool } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgres://shadow:shadowpass@localhost:5432/shadow_access',
});

async function ensureSchema() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS user_progress (
      id SERIAL PRIMARY KEY,
      username TEXT NOT NULL UNIQUE,
      security_score INTEGER NOT NULL DEFAULT 0,
      current_screen TEXT NOT NULL DEFAULT 'screen-scenario',
      track TEXT NOT NULL DEFAULT 'nonIT',
      current_level INTEGER NOT NULL DEFAULT 0,
      current_question INTEGER NOT NULL DEFAULT 0,
      current_step INTEGER NOT NULL DEFAULT 0,
      updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
    );
  `);
  await pool.query(`
    ALTER TABLE user_progress
      ADD COLUMN IF NOT EXISTS track TEXT NOT NULL DEFAULT 'nonIT',
      ADD COLUMN IF NOT EXISTS current_level INTEGER NOT NULL DEFAULT 0,
      ADD COLUMN IF NOT EXISTS current_question INTEGER NOT NULL DEFAULT 0,
      ADD COLUMN IF NOT EXISTS current_step INTEGER NOT NULL DEFAULT 0;
  `);
}

module.exports = { pool, ensureSchema };

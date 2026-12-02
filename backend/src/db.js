const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgres://shadow:shadowpass@localhost:5432/shadow_access',
});

async function ensureSchema() {
  const initSqlPath = path.join(__dirname, '..', 'db', 'init.sql');
  const sql = fs.readFileSync(initSqlPath, 'utf8');
  await pool.query(sql);
}

module.exports = { pool, ensureSchema };

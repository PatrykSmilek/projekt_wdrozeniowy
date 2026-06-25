const path = require('path');
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const staticRoot = path.join(__dirname, '..', 'public');
app.use(express.static(staticRoot));

app.get('/', (req, res) => {
  res.sendFile(path.join(staticRoot, 'index.html'));
});

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgres://shadow:shadowpass@localhost:5432/shadow_access',
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/progress/:username', async (req, res) => {
  const username = req.params.username?.trim();
  if (!username) {
    return res.status(400).json({ error: 'Brak nazwy użytkownika' });
  }

  try {
    const result = await pool.query(
      'SELECT username, security_score, current_screen, updated_at FROM user_progress WHERE username = $1',
      [username]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Użytkownik nie znaleziony' });
    }

    return res.json(result.rows[0]);
  } catch (error) {
    console.error('GET /api/progress error', error);
    return res.status(500).json({ error: 'Błąd serwera' });
  }
});

app.post('/api/progress', async (req, res) => {
  const { username, security_score, currentScreen } = req.body;
  if (!username || typeof security_score !== 'number' || !currentScreen) {
    return res.status(400).json({ error: 'Nieprawidłowe dane wejściowe' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO user_progress (username, security_score, current_screen)
       VALUES ($1, $2, $3)
       ON CONFLICT (username) DO UPDATE SET
         security_score = EXCLUDED.security_score,
         current_screen = EXCLUDED.current_screen,
         updated_at = NOW()
       RETURNING username, security_score, current_screen, updated_at`,
      [username.trim(), security_score, currentScreen]
    );

    return res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('POST /api/progress error', error);
    return res.status(500).json({ error: 'Błąd serwera' });
  }
});

app.get('/api/users', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT username, security_score, current_screen, updated_at FROM user_progress ORDER BY updated_at DESC LIMIT 100'
    );
    return res.json(result.rows);
  } catch (error) {
    console.error('GET /api/users error', error);
    return res.status(500).json({ error: 'Błąd serwera' });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Shadow Access API działa na porcie ${port}`);
});

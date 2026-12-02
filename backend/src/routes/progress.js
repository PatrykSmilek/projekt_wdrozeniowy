const express = require('express');
const { pool } = require('../db');

const router = express.Router();

router.get('/api/progress/:username', async (req, res) => {
  const username = req.params.username?.trim();
  if (!username) {
    return res.status(400).json({ error: 'Brak nazwy użytkownika' });
  }

  try {
    const result = await pool.query(
      'SELECT username, security_score, current_screen, track, updated_at FROM user_progress WHERE username = $1',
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

router.post('/api/progress', async (req, res) => {
  const { username, security_score, currentScreen, track } = req.body;
  if (!username || typeof security_score !== 'number' || !currentScreen) {
    return res.status(400).json({ error: 'Nieprawidłowe dane wejściowe' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO user_progress (username, security_score, current_screen, track)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (username) DO UPDATE SET
         security_score = EXCLUDED.security_score,
         current_screen = EXCLUDED.current_screen,
         track = EXCLUDED.track,
         updated_at = NOW()
       RETURNING username, security_score, current_screen, track, updated_at`,
      [username.trim(), security_score, currentScreen, track || 'nonIT']
    );

    return res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('POST /api/progress error', error);
    return res.status(500).json({ error: 'Błąd serwera' });
  }
});

router.get('/api/users', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT username, security_score, current_screen, track, updated_at FROM user_progress ORDER BY updated_at DESC LIMIT 100'
    );
    return res.json(result.rows);
  } catch (error) {
    console.error('GET /api/users error', error);
    return res.status(500).json({ error: 'Błąd serwera' });
  }
});

module.exports = router;

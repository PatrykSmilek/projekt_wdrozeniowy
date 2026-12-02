const express = require('express');
const { pool } = require('../db');

const router = express.Router();

const PROGRESS_COLUMNS =
  'username, security_score, current_screen, track, current_level, current_question, current_step, updated_at';

function toNonNegativeInt(value) {
  return Number.isInteger(value) && value >= 0 ? value : 0;
}

router.get('/api/progress/:username', async (req, res) => {
  const username = req.params.username?.trim();
  if (!username) {
    return res.status(400).json({ error: 'Brak nazwy użytkownika' });
  }

  try {
    const result = await pool.query(
      `SELECT ${PROGRESS_COLUMNS} FROM user_progress WHERE username = $1`,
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
  const {
    username,
    security_score,
    currentScreen,
    track,
    currentLevel,
    currentQuestion,
    currentStep
  } = req.body;

  if (!username || !username.trim() || typeof security_score !== 'number' || !currentScreen) {
    return res.status(400).json({ error: 'Nieprawidłowe dane wejściowe' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO user_progress (
         username, security_score, current_screen, track, current_level, current_question, current_step
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (username) DO UPDATE SET
         security_score = EXCLUDED.security_score,
         current_screen = EXCLUDED.current_screen,
         track = EXCLUDED.track,
         current_level = EXCLUDED.current_level,
         current_question = EXCLUDED.current_question,
         current_step = EXCLUDED.current_step,
         updated_at = NOW()
       RETURNING ${PROGRESS_COLUMNS}`,
      [
        username.trim(),
        security_score,
        currentScreen,
        track === 'it' ? 'it' : 'nonIT',
        toNonNegativeInt(currentLevel),
        toNonNegativeInt(currentQuestion),
        toNonNegativeInt(currentStep)
      ]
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
      `SELECT ${PROGRESS_COLUMNS} FROM user_progress ORDER BY updated_at DESC LIMIT 100`
    );
    return res.json(result.rows);
  } catch (error) {
    console.error('GET /api/users error', error);
    return res.status(500).json({ error: 'Błąd serwera' });
  }
});

module.exports = router;

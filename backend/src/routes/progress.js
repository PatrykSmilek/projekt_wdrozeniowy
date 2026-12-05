const express = require('express');
const { pool } = require('../db');

const router = express.Router();

const PROGRESS_COLUMNS = [
  'username',
  'track',
  'security_score',
  'best_score',
  'max_score',
  'completed',
  'current_screen',
  'current_level',
  'current_question',
  'current_step',
  'started_at',
  'updated_at',
  'completed_at'
].join(', ');

function toNonNegativeInt(value) {
  return Number.isInteger(value) && value >= 0 ? value : 0;
}

router.get('/api/progress/:username', async (req, res) => {
  const username = req.params.username?.trim();
  if (!username) {
    return res.status(400).json({ error: 'Brak nazwy użytkownika' });
  }

  const trackQuery = req.query.track;
  const hasTrackFilter = trackQuery === 'it' || trackQuery === 'nonIT';

  try {
    const result = hasTrackFilter
      ? await pool.query(
          `SELECT ${PROGRESS_COLUMNS} FROM user_progress WHERE username = $1 AND track = $2`,
          [username, trackQuery]
        )
      : await pool.query(
          `SELECT ${PROGRESS_COLUMNS} FROM user_progress WHERE username = $1 ORDER BY updated_at DESC LIMIT 1`,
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
    maxScore,
    completed,
    currentScreen,
    track,
    currentLevel,
    currentQuestion,
    currentStep
  } = req.body;

  if (!username || !username.trim() || typeof security_score !== 'number' || !currentScreen) {
    return res.status(400).json({ error: 'Nieprawidłowe dane wejściowe' });
  }

  const trimmedUsername = username.trim();
  const normalizedTrack = track === 'it' ? 'it' : 'nonIT';
  const defaultMaxScore = normalizedTrack === 'it' ? 270 : 260;
  const resolvedMaxScore =
    Number.isInteger(maxScore) && maxScore > 0 ? maxScore : defaultMaxScore;
  const isCompleted = Boolean(completed);

  try {
    await pool.query(
      `INSERT INTO users (username)
       VALUES ($1)
       ON CONFLICT (username) DO UPDATE SET last_seen_at = NOW()`,
      [trimmedUsername]
    );

    const result = await pool.query(
      `INSERT INTO user_progress (
         username, track, security_score, best_score, max_score, completed,
         current_screen, current_level, current_question, current_step, completed_at
       )
       VALUES ($1, $2, $3, $3, $4, $5, $6, $7, $8, $9, CASE WHEN $5 THEN NOW() ELSE NULL END)
       ON CONFLICT (username, track) DO UPDATE SET
         security_score = EXCLUDED.security_score,
         best_score = GREATEST(user_progress.best_score, EXCLUDED.best_score),
         max_score = EXCLUDED.max_score,
         completed = user_progress.completed OR EXCLUDED.completed,
         current_screen = EXCLUDED.current_screen,
         current_level = EXCLUDED.current_level,
         current_question = EXCLUDED.current_question,
         current_step = EXCLUDED.current_step,
         updated_at = NOW(),
         completed_at = COALESCE(user_progress.completed_at, EXCLUDED.completed_at)
       RETURNING ${PROGRESS_COLUMNS}`,
      [
        trimmedUsername,
        normalizedTrack,
        security_score,
        resolvedMaxScore,
        isCompleted,
        currentScreen,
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

router.get('/api/summary/:username', async (req, res) => {
  const username = req.params.username?.trim();
  if (!username) {
    return res.status(400).json({ error: 'Brak nazwy użytkownika' });
  }

  const normalizedTrack = req.query.track === 'it' ? 'it' : 'nonIT';

  try {
    const result = await pool.query(
      'SELECT * FROM v_player_summary WHERE username = $1 AND track = $2',
      [username, normalizedTrack]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Podsumowanie nie znalezione' });
    }
    return res.json(result.rows[0]);
  } catch (error) {
    console.error('GET /api/summary error', error);
    return res.status(500).json({ error: 'Błąd serwera' });
  }
});

router.get('/api/users', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM v_player_summary LIMIT 100');
    return res.json(result.rows);
  } catch (error) {
    console.error('GET /api/users error', error);
    return res.status(500).json({ error: 'Błąd serwera' });
  }
});

router.delete('/api/users/:username', async (req, res) => {
  const username = req.params.username?.trim();
  if (!username) {
    return res.status(400).json({ error: 'Brak nazwy użytkownika' });
  }

  try {
    const result = await pool.query(
      'DELETE FROM users WHERE username = $1 RETURNING username',
      [username]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Użytkownik nie znaleziony' });
    }
    return res.json({ deleted: result.rows[0].username });
  } catch (error) {
    console.error('DELETE /api/users error', error);
    return res.status(500).json({ error: 'Błąd serwera' });
  }
});

module.exports = router;

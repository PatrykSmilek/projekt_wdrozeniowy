const express = require('express');
const { pool } = require('../db');
const { requireAdmin } = require('../middleware/adminAuth');

const router = express.Router();

const MAX_USERNAME_LENGTH = 40;
const MAX_ALLOWED_SCORE = 10000;

const VALID_TRACKS = new Set(['nonIT', 'it']);
const VALID_SCREENS = new Set([
  'screen-path',
  'screen-modules',
  'screen-modules-complete',
  'screen-scenario',
  'screen-bad',
  'screen-good',
  'screen-good-summary',
  'screen-good-final',
  'screen-complete'
]);

const PROGRESS_COLUMNS = [
  'username',
  'track',
  'run_number',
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

function normalizeUsername(value) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > MAX_USERNAME_LENGTH) return null;
  return trimmed;
}

function toNonNegativeInt(value) {
  return Number.isInteger(value) && value >= 0 ? value : 0;
}

router.get('/api/progress/:username', async (req, res) => {
  const username = normalizeUsername(req.params.username);
  if (!username) {
    return res.status(400).json({ error: 'Nieprawidłowa nazwa użytkownika' });
  }

  const trackQuery = req.query.track;
  if (trackQuery !== undefined && !VALID_TRACKS.has(trackQuery)) {
    return res.status(400).json({ error: 'Nieprawidłowa ścieżka' });
  }
  const hasTrackFilter = trackQuery !== undefined;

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
    currentStep,
    resetRun
  } = req.body || {};

  const trimmedUsername = normalizeUsername(username);
  const validScore =
    Number.isInteger(security_score) && security_score >= 0 && security_score <= MAX_ALLOWED_SCORE;
  const validScreen = typeof currentScreen === 'string' && VALID_SCREENS.has(currentScreen);
  const validTrack = track === undefined || VALID_TRACKS.has(track);

  if (!trimmedUsername || !validScore || !validScreen || !validTrack) {
    return res.status(400).json({ error: 'Nieprawidłowe dane wejściowe' });
  }

  const normalizedTrack = track === 'it' ? 'it' : 'nonIT';
  const defaultMaxScore = normalizedTrack === 'it' ? 270 : 260;
  const resolvedMaxScore =
    Number.isInteger(maxScore) && maxScore > 0 && maxScore <= MAX_ALLOWED_SCORE
      ? maxScore
      : defaultMaxScore;
  const isCompleted = Boolean(completed);
  const isResetRun = Boolean(resetRun);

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
         run_number = CASE WHEN $10 THEN user_progress.run_number + 1 ELSE user_progress.run_number END,
         security_score = EXCLUDED.security_score,
         best_score = GREATEST(user_progress.best_score, EXCLUDED.best_score),
         max_score = EXCLUDED.max_score,
         completed = user_progress.completed OR EXCLUDED.completed,
         current_screen = EXCLUDED.current_screen,
         current_level = EXCLUDED.current_level,
         current_question = EXCLUDED.current_question,
         current_step = EXCLUDED.current_step,
         started_at = CASE WHEN $10 THEN NOW() ELSE user_progress.started_at END,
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
        toNonNegativeInt(currentStep),
        isResetRun
      ]
    );

    return res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('POST /api/progress error', error);
    return res.status(500).json({ error: 'Błąd serwera' });
  }
});

router.get('/api/summary/:username', async (req, res) => {
  const username = normalizeUsername(req.params.username);
  if (!username) {
    return res.status(400).json({ error: 'Nieprawidłowa nazwa użytkownika' });
  }

  const trackQuery = req.query.track;
  if (trackQuery !== undefined && !VALID_TRACKS.has(trackQuery)) {
    return res.status(400).json({ error: 'Nieprawidłowa ścieżka' });
  }
  const normalizedTrack = trackQuery === 'it' ? 'it' : 'nonIT';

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

router.get('/api/users', requireAdmin, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM v_player_summary LIMIT 100');
    return res.json(result.rows);
  } catch (error) {
    console.error('GET /api/users error', error);
    return res.status(500).json({ error: 'Błąd serwera' });
  }
});

router.delete('/api/users/:username', requireAdmin, async (req, res) => {
  const username = normalizeUsername(req.params.username);
  if (!username) {
    return res.status(400).json({ error: 'Nieprawidłowa nazwa użytkownika' });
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

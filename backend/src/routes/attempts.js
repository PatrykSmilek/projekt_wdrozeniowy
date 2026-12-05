const express = require('express');
const { pool } = require('../db');
const { requireAdmin } = require('../middleware/adminAuth');

const router = express.Router();

const MAX_USERNAME_LENGTH = 40;
const VALID_TRACKS = new Set(['nonIT', 'it']);

function isNonNegativeInt(value) {
  return Number.isInteger(value) && value >= 0 && value <= 100;
}

function normalizeUsername(value) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > MAX_USERNAME_LENGTH) return null;
  return trimmed;
}

router.post('/api/attempts', async (req, res) => {
  const {
    username,
    track,
    levelIndex,
    questionIndex,
    stepIndex = 0,
    choice,
    isCorrect
  } = req.body || {};

  const trimmedUsername = normalizeUsername(username);
  const validTrack = track === undefined || VALID_TRACKS.has(track);

  if (
    !trimmedUsername ||
    !validTrack ||
    !isNonNegativeInt(levelIndex) ||
    !isNonNegativeInt(questionIndex) ||
    !isNonNegativeInt(stepIndex) ||
    (choice !== 'A' && choice !== 'B') ||
    typeof isCorrect !== 'boolean'
  ) {
    return res.status(400).json({ error: 'Nieprawidłowe dane próby' });
  }

  const normalizedTrack = track === 'it' ? 'it' : 'nonIT';

  try {
    await pool.query(
      `INSERT INTO users (username)
       VALUES ($1)
       ON CONFLICT (username) DO UPDATE SET last_seen_at = NOW()`,
      [trimmedUsername]
    );

    const result = await pool.query(
      `INSERT INTO answer_attempts (
         username, track, run_number, level_index, question_index, step_index, choice, is_correct
       )
       VALUES (
         $1,
         $2,
         COALESCE((SELECT run_number FROM user_progress WHERE username = $1 AND track = $2), 1),
         $3,
         $4,
         $5,
         $6,
         $7
       )
       RETURNING id, username, track, run_number, level_index, question_index, step_index, choice, is_correct, created_at`,
      [
        trimmedUsername,
        normalizedTrack,
        levelIndex,
        questionIndex,
        stepIndex,
        choice,
        isCorrect
      ]
    );

    return res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('POST /api/attempts error', error);
    return res.status(500).json({ error: 'Błąd serwera' });
  }
});

router.get('/api/question-stats', requireAdmin, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM v_question_stats');
    return res.json(result.rows);
  } catch (error) {
    console.error('GET /api/question-stats error', error);
    return res.status(500).json({ error: 'Błąd serwera' });
  }
});

module.exports = router;

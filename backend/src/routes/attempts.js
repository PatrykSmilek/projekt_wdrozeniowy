const express = require('express');
const { pool } = require('../db');

const router = express.Router();

function isNonNegativeInt(value) {
  return Number.isInteger(value) && value >= 0;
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
  } = req.body;

  if (
    !username ||
    !username.trim() ||
    !isNonNegativeInt(levelIndex) ||
    !isNonNegativeInt(questionIndex) ||
    !isNonNegativeInt(stepIndex) ||
    (choice !== 'A' && choice !== 'B') ||
    typeof isCorrect !== 'boolean'
  ) {
    return res.status(400).json({ error: 'Nieprawidłowe dane próby' });
  }

  const trimmedUsername = username.trim();

  try {
    await pool.query(
      `INSERT INTO users (username)
       VALUES ($1)
       ON CONFLICT (username) DO UPDATE SET last_seen_at = NOW()`,
      [trimmedUsername]
    );

    const result = await pool.query(
      `INSERT INTO answer_attempts (
         username, track, level_index, question_index, step_index, choice, is_correct
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id, username, track, level_index, question_index, step_index, choice, is_correct, created_at`,
      [
        trimmedUsername,
        track === 'it' ? 'it' : 'nonIT',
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

router.get('/api/question-stats', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM v_question_stats');
    return res.json(result.rows);
  } catch (error) {
    console.error('GET /api/question-stats error', error);
    return res.status(500).json({ error: 'Błąd serwera' });
  }
});

module.exports = router;

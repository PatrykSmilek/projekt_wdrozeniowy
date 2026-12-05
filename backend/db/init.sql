CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  last_seen_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS user_progress (
  id SERIAL PRIMARY KEY,
  username TEXT NOT NULL,
  track TEXT NOT NULL DEFAULT 'nonIT',
  run_number INTEGER NOT NULL DEFAULT 1,
  security_score INTEGER NOT NULL DEFAULT 0,
  best_score INTEGER NOT NULL DEFAULT 0,
  max_score INTEGER NOT NULL DEFAULT 260,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  current_screen TEXT NOT NULL DEFAULT 'screen-scenario',
  current_level INTEGER NOT NULL DEFAULT 0,
  current_question INTEGER NOT NULL DEFAULT 0,
  current_step INTEGER NOT NULL DEFAULT 0,
  started_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE
);

ALTER TABLE user_progress
  DROP CONSTRAINT IF EXISTS user_progress_username_key;

ALTER TABLE user_progress
  ADD COLUMN IF NOT EXISTS track TEXT NOT NULL DEFAULT 'nonIT',
  ADD COLUMN IF NOT EXISTS run_number INTEGER NOT NULL DEFAULT 1,
  ADD COLUMN IF NOT EXISTS best_score INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS max_score INTEGER NOT NULL DEFAULT 260,
  ADD COLUMN IF NOT EXISTS completed BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS current_level INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS current_question INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS current_step INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS started_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  ADD COLUMN IF NOT EXISTS completed_at TIMESTAMP WITH TIME ZONE;

CREATE UNIQUE INDEX IF NOT EXISTS user_progress_username_track_idx
  ON user_progress (username, track);

CREATE TABLE IF NOT EXISTS answer_attempts (
  id SERIAL PRIMARY KEY,
  username TEXT NOT NULL,
  track TEXT NOT NULL,
  run_number INTEGER NOT NULL DEFAULT 1,
  level_index INTEGER NOT NULL,
  question_index INTEGER NOT NULL,
  step_index INTEGER NOT NULL DEFAULT 0,
  choice CHAR(1) NOT NULL,
  is_correct BOOLEAN NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

ALTER TABLE answer_attempts
  ADD COLUMN IF NOT EXISTS run_number INTEGER NOT NULL DEFAULT 1;

CREATE INDEX IF NOT EXISTS answer_attempts_user_track_idx
  ON answer_attempts (username, track, created_at);

CREATE INDEX IF NOT EXISTS answer_attempts_user_track_run_idx
  ON answer_attempts (username, track, run_number, created_at);

INSERT INTO users (username, created_at, last_seen_at)
SELECT username, MIN(started_at), MAX(updated_at)
FROM user_progress
GROUP BY username
ON CONFLICT (username) DO NOTHING;

INSERT INTO users (username, created_at, last_seen_at)
SELECT username, MIN(created_at), MAX(created_at)
FROM answer_attempts
GROUP BY username
ON CONFLICT (username) DO NOTHING;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'user_progress_username_fkey'
  ) THEN
    ALTER TABLE user_progress
      ADD CONSTRAINT user_progress_username_fkey
      FOREIGN KEY (username) REFERENCES users(username) ON DELETE CASCADE;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'answer_attempts_username_fkey'
  ) THEN
    ALTER TABLE answer_attempts
      ADD CONSTRAINT answer_attempts_username_fkey
      FOREIGN KEY (username) REFERENCES users(username) ON DELETE CASCADE;
  END IF;
END $$;

DROP VIEW IF EXISTS v_player_summary;
CREATE VIEW v_player_summary AS
WITH first_tries AS (
  SELECT DISTINCT ON (username, track, run_number, level_index, question_index, step_index)
    username,
    track,
    run_number,
    level_index,
    question_index,
    step_index,
    is_correct AS first_try_correct
  FROM answer_attempts
  ORDER BY username, track, run_number, level_index, question_index, step_index, created_at ASC, id ASC
),
decision_totals AS (
  SELECT
    username,
    track,
    run_number,
    COUNT(*)::INTEGER AS decisions_attempted,
    COUNT(*) FILTER (WHERE first_try_correct)::INTEGER AS first_try_correct_count
  FROM first_tries
  GROUP BY username, track, run_number
),
attempt_totals AS (
  SELECT
    username,
    track,
    run_number,
    COUNT(*)::INTEGER AS total_attempts,
    COUNT(*) FILTER (WHERE NOT is_correct)::INTEGER AS wrong_attempts
  FROM answer_attempts
  GROUP BY username, track, run_number
)
SELECT
  p.username,
  p.track,
  p.run_number,
  p.security_score,
  p.best_score,
  p.max_score,
  p.completed,
  COALESCE(d.decisions_attempted, 0) AS decisions_attempted,
  COALESCE(d.first_try_correct_count, 0) AS first_try_correct,
  CASE
    WHEN COALESCE(d.decisions_attempted, 0) > 0
      THEN ROUND(100.0 * d.first_try_correct_count / d.decisions_attempted, 1)::FLOAT8
    ELSE 0.0
  END AS first_try_accuracy_pct,
  COALESCE(a.wrong_attempts, 0) AS wrong_attempts,
  COALESCE(a.total_attempts, 0) AS total_attempts,
  p.current_level,
  p.current_question,
  p.current_step,
  p.started_at,
  p.updated_at,
  p.completed_at
FROM user_progress p
LEFT JOIN decision_totals d
  ON d.username = p.username AND d.track = p.track AND d.run_number = p.run_number
LEFT JOIN attempt_totals a
  ON a.username = p.username AND a.track = p.track AND a.run_number = p.run_number
ORDER BY p.updated_at DESC;

DROP VIEW IF EXISTS v_question_stats;
CREATE VIEW v_question_stats AS
WITH first_tries AS (
  SELECT DISTINCT ON (username, track, level_index, question_index, step_index)
    username,
    track,
    level_index,
    question_index,
    step_index,
    is_correct AS first_try_correct
  FROM answer_attempts
  ORDER BY username, track, level_index, question_index, step_index, created_at ASC, id ASC
),
attempt_counts AS (
  SELECT
    track,
    level_index,
    question_index,
    step_index,
    COUNT(*)::INTEGER AS total_attempts,
    COUNT(*) FILTER (WHERE NOT is_correct)::INTEGER AS wrong_attempts
  FROM answer_attempts
  GROUP BY track, level_index, question_index, step_index
)
SELECT
  f.track,
  f.level_index + 1 AS level_number,
  f.question_index + 1 AS question_number,
  f.step_index + 1 AS step_number,
  COUNT(*)::INTEGER AS players_count,
  COUNT(*) FILTER (WHERE f.first_try_correct)::INTEGER AS first_try_correct,
  ROUND(100.0 * COUNT(*) FILTER (WHERE f.first_try_correct) / COUNT(*), 1)::FLOAT8 AS first_try_accuracy_pct,
  a.wrong_attempts,
  a.total_attempts
FROM first_tries f
JOIN attempt_counts a
  ON a.track = f.track
 AND a.level_index = f.level_index
 AND a.question_index = f.question_index
 AND a.step_index = f.step_index
GROUP BY f.track, f.level_index, f.question_index, f.step_index, a.wrong_attempts, a.total_attempts
ORDER BY f.track, f.level_index, f.question_index, f.step_index;

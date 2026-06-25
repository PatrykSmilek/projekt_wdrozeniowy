CREATE TABLE IF NOT EXISTS user_progress (
  id SERIAL PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  security_score INTEGER NOT NULL DEFAULT 0,
  current_screen TEXT NOT NULL DEFAULT 'screen-scenario',
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

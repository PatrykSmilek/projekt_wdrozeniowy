const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const publicRoot = path.join(__dirname, '..', 'public');
const frontendRoot = path.join(__dirname, '..', 'frontend');
const staticRoot = fs.existsSync(publicRoot) ? publicRoot : frontendRoot;
app.use(express.static(staticRoot));

app.get('/', (req, res) => {
  res.sendFile(path.join(staticRoot, 'index.html'));
});

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgres://shadow:shadowpass@localhost:5432/shadow_access',
});

async function ensureSchema() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS user_progress (
      id SERIAL PRIMARY KEY,
      username TEXT NOT NULL UNIQUE,
      security_score INTEGER NOT NULL DEFAULT 0,
      current_screen TEXT NOT NULL DEFAULT 'screen-scenario',
      track TEXT NOT NULL DEFAULT 'nonIT',
      updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
    );
  `);
  await pool.query(`
    ALTER TABLE user_progress
    ADD COLUMN IF NOT EXISTS track TEXT NOT NULL DEFAULT 'nonIT';
  `);
}

ensureSchema().catch(err => {
  console.error('Schema migration failed', err);
  process.exit(1);
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/game-assets', (req, res) => {
  const getFrames = (animation, direction) => {
    const directory = path.join(staticRoot, 'assets', 'game', 'characters', 'player', animation, direction);
    if (!fs.existsSync(directory)) return [];

    return fs.readdirSync(directory)
      .filter(file => /^frame_\d+\.png$/i.test(file))
      .sort((a, b) => {
        const frameA = Number(a.match(/\d+/)[0]);
        const frameB = Number(b.match(/\d+/)[0]);
        return frameA - frameB;
      })
      .map(file => `assets/game/characters/player/${animation}/${direction}/${file}`);
  };

  res.json({
    dungeonBackground: fs.existsSync(path.join(staticRoot, 'assets', 'game', 'dungeon', 'background.png')),
    playerWalk: fs.existsSync(path.join(staticRoot, 'assets', 'game', 'characters', 'player', 'walk.png')),
    playerAnimations: {
      running: {
        east: getFrames('Running', 'east'),
        west: getFrames('Running', 'west')
      },
      idle: {
        south: getFrames('Idle', 'south'),
        east: getFrames('Idle', 'east')
      }
    }
  });
});

app.get('/api/progress/:username', async (req, res) => {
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

app.post('/api/progress', async (req, res) => {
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

app.get('/api/users', async (req, res) => {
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

const port = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Shadow Access API działa na porcie ${port}`);
  });
}

module.exports = app;

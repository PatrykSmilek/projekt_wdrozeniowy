const fs = require('fs');
const path = require('path');
const express = require('express');

function createAssetsRouter(staticRoot) {
  const router = express.Router();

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

  router.get('/api/game-assets', (req, res) => {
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

  return router;
}

module.exports = { createAssetsRouter };

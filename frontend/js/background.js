// Inicjalizacja Phasera i bezpieczny dostęp do sceny tła z logiki gry.
import { BackgroundScene } from './scenes/BackgroundScene.js';

let game = null;
let pendingProgress = null;

export function initBackground() {
  const sceneInstance = new BackgroundScene(scene => {
    if (pendingProgress) {
      scene.updateDungeonProgress(pendingProgress.score, pendingProgress.maxScore);
      pendingProgress = null;
    }
  });

  game = new Phaser.Game({
    type: Phaser.AUTO,
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#0F1624',
    parent: 'phaser-bg',
    scene: [sceneInstance],
    scale: { mode: Phaser.Scale.RESIZE, autoCenter: Phaser.Scale.NONE },
    render: { antialias: false, pixelArt: true, roundPixels: true }
  });
}

function getScene() {
  const scene = game?.scene.getScene('BackgroundScene');
  return scene?.player ? scene : null;
}

export const background = {
  updateProgress: (score, maxScore) => {
    const scene = getScene();
    if (scene) {
      scene.updateDungeonProgress(score, maxScore);
    } else {
      pendingProgress = { score, maxScore };
    }
  },
  flashRed: () => getScene()?.flashRed(),
  flashGreen: () => getScene()?.flashGreen()
};

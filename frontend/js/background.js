// Inicjalizacja Phasera i bezpieczny dostęp do sceny tła z logiki gry.
import { BackgroundScene } from './scenes/BackgroundScene.js';

let game = null;

export function initBackground() {
  game = new Phaser.Game({
    type: Phaser.AUTO,
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#0F1624',
    parent: 'phaser-bg',
    scene: [BackgroundScene],
    scale: { mode: Phaser.Scale.RESIZE, autoCenter: Phaser.Scale.NONE },
    render: { antialias: false, pixelArt: true, roundPixels: true }
  });
}

// Zwraca scenę dopiero, gdy jest gotowa (postać utworzona); wcześniej wywołania są ignorowane.
function getScene() {
  const scene = game?.scene.getScene('BackgroundScene');
  return scene?.player ? scene : null;
}

export const background = {
  updateProgress: (score, maxScore) => getScene()?.updateDungeonProgress(score, maxScore),
  flashRed: () => getScene()?.flashRed(),
  flashGreen: () => getScene()?.flashGreen()
};

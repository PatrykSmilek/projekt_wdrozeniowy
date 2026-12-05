import { BackgroundScene } from './scenes/BackgroundScene.js';

let game = null;
let pendingProgress = null;
let fallbackFillEl = null;

function enableCssFallback() {
  const container = typeof document !== 'undefined' ? document.getElementById('phaser-bg') : null;
  if (!container || fallbackFillEl) return;

  container.classList.add('bg-fallback');
  const bar = document.createElement('div');
  bar.className = 'bg-fallback-dungeon';
  const track = document.createElement('div');
  track.className = 'bg-fallback-track';
  fallbackFillEl = document.createElement('div');
  fallbackFillEl.className = 'bg-fallback-fill';
  track.appendChild(fallbackFillEl);
  bar.appendChild(track);
  container.appendChild(bar);

  if (pendingProgress) {
    updateFallbackProgress(pendingProgress.score, pendingProgress.maxScore);
    pendingProgress = null;
  }
}

function updateFallbackProgress(score = 0, maxScore = 100) {
  if (!fallbackFillEl) return;
  const ratio = maxScore > 0 ? Math.max(0, Math.min(1, score / maxScore)) : 0;
  fallbackFillEl.style.width = `${Math.round(ratio * 100)}%`;
}

export function initBackground() {
  if (typeof globalThis.Phaser === 'undefined') {
    console.warn('Phaser 3 jest niedostępny (tryb offline / blokada CDN) – uruchomiono tło zastępcze CSS.');
    enableCssFallback();
    return;
  }

  try {
    const sceneInstance = new BackgroundScene(scene => {
      if (pendingProgress) {
        scene.updateDungeonProgress(pendingProgress.score, pendingProgress.maxScore);
        pendingProgress = null;
      }
    });

    game = new globalThis.Phaser.Game({
      type: globalThis.Phaser.AUTO,
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: '#0F1624',
      parent: 'phaser-bg',
      scene: [sceneInstance],
      scale: { mode: globalThis.Phaser.Scale.RESIZE, autoCenter: globalThis.Phaser.Scale.NONE },
      render: { antialias: false, pixelArt: true, roundPixels: true }
    });
  } catch (err) {
    console.warn('Nie udało się zainicjalizować sceny Phaser – uruchomiono tło zastępcze CSS:', err);
    game = null;
    enableCssFallback();
  }
}

function getScene() {
  const scene = game?.scene?.getScene('BackgroundScene');
  return scene?.player ? scene : null;
}

export const background = {
  updateProgress: (score, maxScore) => {
    const scene = getScene();
    if (scene) {
      scene.updateDungeonProgress(score, maxScore);
    } else if (fallbackFillEl) {
      updateFallbackProgress(score, maxScore);
    } else {
      pendingProgress = { score, maxScore };
    }
  },
  flashRed: () => getScene()?.flashRed(),
  flashGreen: () => getScene()?.flashGreen()
};

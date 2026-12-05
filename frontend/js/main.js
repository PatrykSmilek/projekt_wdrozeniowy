import * as game from './game.js';
import { initBackground } from './background.js';
import { $ } from './ui.js';

const actions = {
  'choose-track': el => game.chooseTrack(el.dataset.track),
  'path-home': () => game.returnToPathSelection(),
  'track-levels': () => game.openTrackLevels(),
  'restart-track': () => game.restartCurrentTrack(),
  'complete-summary': () => game.openCompleteSummary(),
  'answer': el => game.answer(el.dataset.choice),
  'retry': () => game.retryQuestion(),
  'next': () => game.nextQuestion(),
  'continue-case': () => game.continueAfterMultiStepScenario(),
  'next-level': () => game.goToNextLevel(),
  'reset': () => game.resetGame(),
  'open-login': () => game.showLogin(),
  'play-guest': () => game.playAsGuest(),
  'load-progress': () => game.loadProgressManual(),
  'save-progress': () => game.saveProgressManual(),
  'logout': () => game.logout()
};

document.addEventListener('click', event => {
  const el = event.target.closest('[data-action]');
  if (el) actions[el.dataset.action]?.(el);
});

$('login-form')?.addEventListener('submit', event => {
  event.preventDefault();
  game.loginWithName($('login-name').value);
});

try {
  initBackground();
} catch (err) {
  console.warn('Tło gry niedostępne:', err);
}
game.init();

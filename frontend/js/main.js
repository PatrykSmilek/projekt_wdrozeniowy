// Punkt wejścia: podpina przyciski (atrybut data-action) i uruchamia grę.
import * as game from './game.js';
import { initBackground } from './background.js';

const actions = {
  'choose-track': el => game.chooseTrack(el.dataset.track),
  'path-home': () => game.returnToPathSelection(),
  'answer': el => game.answer(el.dataset.choice),
  'toggle-clue': () => game.toggleClue(),
  'retry': () => game.retryQuestion(),
  'next': () => game.nextQuestion(),
  'continue-case': () => game.continueAfterMultiStepScenario(),
  'next-level': () => game.goToNextLevel(),
  'reset': () => game.resetGame()
};

document.addEventListener('click', event => {
  const el = event.target.closest('[data-action]');
  if (el) actions[el.dataset.action]?.(el);
});

initBackground();
game.init();

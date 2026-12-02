// Przebieg rozgrywki: wybór ścieżki i modułu, pytania, punkty, przejścia między poziomami.
import { PTS_PER_DECISION, countDecisions } from './data/index.js';
import {
  state, getActiveTrack, getActiveLevel, getActiveQuestion, getActiveDecision, getMaxScore
} from './state.js';
import { background } from './background.js';
import {
  $, show, hide, toggle, showScreen, updateScore, triggerFlash, resetProgressBar, fillProgressBar
} from './ui.js';

function refreshScore() {
  updateScore(state.score, getMaxScore());
}

function resetScore() {
  state.score = 0;
  refreshScore();
  background.updateProgress(0, getMaxScore());
}

// ── Wybór ścieżki i modułu ─────────────────────────────────

export function chooseTrack(track) {
  state.track = track === 'it' ? 'it' : 'nonIT';
  state.level = 0;
  state.question = 0;
  state.step = 0;
  resetScore();

  renderModuleSelection();
  show('btn-path-home');
  showScreen('screen-modules');
}

function renderModuleSelection() {
  const list = $('module-list');
  const track = getActiveTrack();

  $('module-track-description').textContent =
    `Ścieżka ${track.name} · wybierz moduł, od którego chcesz zacząć.`;
  list.replaceChildren();

  track.levels.forEach((level, index) => {
    const moduleButton = document.createElement('button');
    const title = document.createElement('span');
    const details = document.createElement('span');

    moduleButton.type = 'button';
    moduleButton.className = 'module-choice';
    title.className = 'module-choice-title';
    title.textContent = level.label;
    details.className = 'module-choice-details';
    details.textContent = `${level.questions.length} scenariuszy · ${countDecisions(level)} decyzji`;
    moduleButton.append(title, details);
    moduleButton.addEventListener('click', () => startModule(index));
    list.appendChild(moduleButton);
  });
}

function startModule(levelIndex) {
  state.question = 0;
  state.step = 0;
  resetScore();

  showScreen('screen-scenario');
  loadLevel(levelIndex);
}

export function returnToPathSelection() {
  hide('btn-path-home');
  showScreen('screen-path');
}

// ── Poziomy i pytania ──────────────────────────────────────

// Ładuje metadane poziomu (ikona, nagłówek, stopka) i pierwsze pytanie.
function loadLevel(levelIndex) {
  const { levels } = getActiveTrack();
  state.level = Math.min(levelIndex, levels.length - 1);
  const lvl = getActiveLevel();
  const icon = $('level-icon');

  $('level-label').textContent = lvl.label;
  $('footer-level').textContent = `SHADOW ACCESS \u00b7 ${lvl.footerName} \u00b7 Seargin`;
  icon.className = lvl.iconClass;
  icon.innerHTML = lvl.iconHTML;

  background.updateProgress(state.score, getMaxScore());
  refreshScore();

  hide('good-final-section', 'good-next-section', 'multi-step-summary-section', 'screen-good', 'screen-bad');
  resetProgressBar();
  show('screen-scenario');
  loadQuestion(0);
}

function loadQuestion(questionIndex) {
  state.question = questionIndex;
  state.step = 0;
  renderQuestion();
}

function renderQuestion() {
  const lvl = getActiveLevel();
  const question = getActiveQuestion();
  const isMultiStep = Boolean(question.steps);
  const decision = getActiveDecision();

  $('question-counter').textContent = isMultiStep
    ? `Sprawa ${state.question + 1} / ${lvl.questions.length} · Krok ${state.step + 1} / ${question.steps.length}`
    : `Pytanie ${state.question + 1} / ${lvl.questions.length}`;
  $('scenario-text').innerHTML = isMultiStep
    ? `<strong class="multi-step-title">${question.title}</strong><span class="multi-step-context">${question.scenarioText}</span><span class="multi-step-prompt">${decision.scenarioText}</span>`
    : question.scenarioText;

  $('btn-a').innerHTML = `A \u00a0\u2014\u00a0 ${decision.btnA}`;
  $('btn-b').innerHTML = `B \u00a0\u2014\u00a0 ${decision.btnB}`;

  toggle('scenario-clue-section', isMultiStep);
  setClueVisible(false);
  $('scenario-clue').textContent = isMultiStep ? decision.clue : '';
  if (!isMultiStep) {
    $('good-next-button').textContent = 'Następne pytanie →';
  }
}

function setClueVisible(visible) {
  const clueToggle = $('scenario-clue-toggle');
  clueToggle.setAttribute('aria-expanded', String(visible));
  clueToggle.textContent = visible ? 'Ukryj wskazówkę' : 'Pokaż wskazówkę';
  toggle('scenario-clue', visible);
}

export function toggleClue() {
  setClueVisible($('scenario-clue-toggle').getAttribute('aria-expanded') !== 'true');
}

// ── Odpowiedzi ─────────────────────────────────────────────

export function answer(choice) {
  if (choice === getActiveDecision().correctBtn) {
    handleGoodChoice();
  } else {
    handleBadChoice();
  }
}

// Zła decyzja wyświetla wyjaśnienie i pozwala ponowić wybór bez utraty punktów.
function handleBadChoice() {
  const decision = getActiveDecision();
  $('bad-event-desc').innerHTML = decision.badEventDesc;
  $('knowledge-title').innerHTML = decision.knowledgeTitle;
  $('knowledge-text').innerHTML = decision.knowledgeText;

  hide('screen-scenario');
  show('screen-bad');

  triggerFlash('red');
  background.flashRed();
}

// Dobra decyzja: +10 pkt.
function handleGoodChoice() {
  state.score = Math.min(getMaxScore(), state.score + PTS_PER_DECISION);
  refreshScore();
  background.updateProgress(state.score, getMaxScore());

  const lvl = getActiveLevel();
  const question = getActiveQuestion();
  const isLastQuestion = state.question === lvl.questions.length - 1;

  hide('screen-scenario');
  show('screen-good');
  $('good-desc').innerHTML = getActiveDecision().goodDesc;

  if (question.steps) {
    const isLastStep = state.step === question.steps.length - 1;
    show('good-next-section');
    hide('good-final-section', 'multi-step-summary-section');
    $('good-progress-text').textContent =
      `Krok ${state.step + 1} z ${question.steps.length} ukończony · +${PTS_PER_DECISION} pkt`;
    $('good-next-button').textContent = isLastStep ? 'Zobacz podsumowanie sprawy' : 'Następny krok →';
  } else if (isLastQuestion) {
    showLevelCompletion();
  } else {
    show('good-next-section');
    hide('good-final-section', 'multi-step-summary-section');
    $('good-progress-text').textContent =
      `+${PTS_PER_DECISION} pkt  ·  Pytanie ${state.question + 1} z ${lvl.questions.length} zaliczone`;
    $('good-next-button').textContent = 'Następne pytanie →';
  }

  triggerFlash('green');
  background.flashGreen();
}

function showLevelCompletion() {
  const lvl = getActiveLevel();
  const isLastLevel = state.level === getActiveTrack().levels.length - 1;
  const maxScore = getMaxScore();

  hide('good-next-section', 'multi-step-summary-section');
  show('good-final-section');
  $('level-end-text').textContent = lvl.endText;
  $('score-summary').textContent =
    `Wynik po ${lvl.footerName}: ${state.score} / ${maxScore}  ·  ${state.score} pkt łącznie`;
  fillProgressBar(state.score, maxScore);

  toggle('btn-next-level', !isLastLevel);
  toggle('btn-game-complete', isLastLevel);
}

// ── Nawigacja ──────────────────────────────────────────────

export function nextQuestion() {
  const question = getActiveQuestion();
  if (question.steps) {
    if (state.step < question.steps.length - 1) {
      state.step++;
      hide('screen-good');
      show('screen-scenario');
      renderQuestion();
      return;
    }

    const { summary } = question;
    hide('good-next-section');
    $('multi-step-summary-intro').textContent = summary.intro;
    $('multi-step-summary-list').innerHTML = summary.points.map(point => `<li>${point}</li>`).join('');
    $('multi-step-summary-takeaway').textContent = summary.takeaway;
    show('multi-step-summary-section');
    return;
  }

  hide('screen-good');
  show('screen-scenario');
  loadQuestion(state.question + 1);
}

export function continueAfterMultiStepScenario() {
  const isLastQuestion = state.question === getActiveLevel().questions.length - 1;
  if (isLastQuestion) {
    showLevelCompletion();
    return;
  }

  hide('screen-good', 'multi-step-summary-section');
  show('screen-scenario');
  loadQuestion(state.question + 1);
}

export function goToNextLevel() {
  state.question = 0;
  loadLevel(state.level + 1);
}

// Ponawia to samo pytanie (nie zmienia wyniku).
export function retryQuestion() {
  hide('screen-bad');
  show('screen-scenario');
}

export function resetGame() {
  state.score = 0;
  state.track = 'nonIT';
  state.level = 0;
  state.question = 0;
  state.step = 0;
  refreshScore();
  background.updateProgress(0, getMaxScore());
  hide('btn-path-home');
  showScreen('screen-path');
}

export function init() {
  refreshScore();
  showScreen('screen-path');
}

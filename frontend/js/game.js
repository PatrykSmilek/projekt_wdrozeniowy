import { PTS_PER_DECISION, countDecisions } from './data/index.js';
import {
  state,
  getActiveTrack,
  getActiveLevel,
  getActiveQuestion,
  getActiveDecision,
  getMaxScore,
  createSnapshot,
  applySnapshot
} from './state.js';
import {
  loadLocalProgress,
  saveLocalProgress,
  clearLocalProgress,
  fetchRemoteProgress,
  saveRemoteProgress,
  recordAttempt
} from './api.js';
import { background } from './background.js';
import {
  $,
  show,
  hide,
  toggle,
  showScreen,
  updateScore,
  triggerFlash,
  resetProgressBar,
  fillProgressBar,
  updateUserHeader,
  openLoginModal,
  closeLoginModal,
  showToast
} from './ui.js';

function refreshScore() {
  updateScore(state.score, getMaxScore());
}

function navigateToScreen(screenId, persistedId = screenId) {
  state.screen = persistedId;
  showScreen(screenId);
}

async function persistProgress({ silent = true } = {}) {
  const snapshot = createSnapshot();
  saveLocalProgress(snapshot);

  if (state.username) {
    const savedRemotely = await saveRemoteProgress(snapshot);
    if (!silent) {
      showToast(savedRemotely ? 'Zapisano postęp w bazie danych.' : 'Zapisano postęp lokalnie (tryb offline).');
    }
  } else if (!silent) {
    showToast('Zapisano postęp lokalnie.');
  }
}

function resetScore() {
  state.score = 0;
  refreshScore();
  background.updateProgress(0, getMaxScore());
}

function applyLevelHeader(lvl) {
  const icon = $('level-icon');
  $('level-label').textContent = lvl.label;
  $('footer-level').textContent = `SHADOW ACCESS \u00b7 ${lvl.footerName} \u00b7 Seargin`;
  icon.className = lvl.iconClass;
  icon.innerHTML = lvl.iconHTML;
}

export async function chooseTrack(track) {
  const normalizedTrack = track === 'it' ? 'it' : 'nonIT';
  state.track = normalizedTrack;
  state.level = 0;
  state.question = 0;
  state.step = 0;
  state.completed = false;
  resetScore();

  let resumableSnapshot = null;
  if (state.username) {
    const remote = await fetchRemoteProgress(state.username, normalizedTrack);
    if (state.track !== normalizedTrack) return;
    if (remote) {
      applySnapshot(remote);
      refreshScore();
      background.updateProgress(state.score, getMaxScore());
      const savedScreen = remote.screen || remote.current_screen;
      if (savedScreen && savedScreen !== 'screen-path' && savedScreen !== 'screen-modules') {
        resumableSnapshot = remote;
      }
    }
  }

  renderModuleSelection(resumableSnapshot);
  show('btn-path-home');
  navigateToScreen('screen-modules');
  saveLocalProgress(createSnapshot());
}

function resumeTrackProgress(snapshot) {
  applySnapshot(snapshot);
  restoreViewFromState();
  saveLocalProgress(createSnapshot());
}

function renderModuleSelection(resumableSnapshot = null) {
  const list = $('module-list');
  const track = getActiveTrack();

  $('module-track-description').textContent =
    `Ścieżka ${track.name} · wybierz moduł, od którego chcesz zacząć.`;
  list.replaceChildren();

  if (resumableSnapshot) {
    const savedLevel = getActiveLevel();
    const resumeButton = document.createElement('button');
    const resumeTitle = document.createElement('span');
    const resumeDetails = document.createElement('span');

    resumeButton.type = 'button';
    resumeButton.className = 'module-choice module-choice-resume';
    resumeTitle.className = 'module-choice-title';
    resumeTitle.textContent = 'Kontynuuj zapisany postęp \u2192';
    resumeDetails.className = 'module-choice-details';
    resumeDetails.textContent =
      `${savedLevel.label} · Scenariusz ${state.question + 1} / ${savedLevel.questions.length} · Wynik: ${state.score} / ${getMaxScore()} pkt`;
    resumeButton.append(resumeTitle, resumeDetails);
    resumeButton.addEventListener('click', () => resumeTrackProgress(resumableSnapshot));
    list.appendChild(resumeButton);
  }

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
  state.completed = false;
  resetScore();

  loadLevel(levelIndex);
  persistProgress();
}

export function returnToPathSelection() {
  hide('btn-path-home');
  navigateToScreen('screen-path');
  saveLocalProgress(createSnapshot());
}

function loadLevel(levelIndex) {
  const { levels } = getActiveTrack();
  state.level = Math.min(levelIndex, levels.length - 1);
  applyLevelHeader(getActiveLevel());

  background.updateProgress(state.score, getMaxScore());
  refreshScore();

  hide('good-final-section', 'good-next-section', 'multi-step-summary-section');
  resetProgressBar();
  show('btn-path-home');
  loadQuestion(0);
  navigateToScreen('screen-scenario');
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

export function answer(choice) {
  const isCorrect = choice === getActiveDecision().correctBtn;
  if (state.username) {
    recordAttempt({
      username: state.username,
      track: state.track,
      levelIndex: state.level,
      questionIndex: state.question,
      stepIndex: state.step,
      choice,
      isCorrect
    });
  }
  if (isCorrect) {
    handleGoodChoice();
  } else {
    handleBadChoice();
  }
}

function handleBadChoice() {
  const decision = getActiveDecision();
  $('bad-event-desc').innerHTML = decision.badEventDesc;
  $('knowledge-title').innerHTML = decision.knowledgeTitle;
  $('knowledge-text').innerHTML = decision.knowledgeText;

  navigateToScreen('screen-bad');
  triggerFlash('red');
  background.flashRed();
}

function renderGoodScreenContent() {
  const lvl = getActiveLevel();
  const question = getActiveQuestion();
  const isLastQuestion = state.question === lvl.questions.length - 1;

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
}

function renderMultiStepSummary() {
  const { summary } = getActiveQuestion();
  hide('good-next-section', 'good-final-section');
  $('good-desc').innerHTML = getActiveDecision().goodDesc;
  $('multi-step-summary-intro').textContent = summary.intro;
  $('multi-step-summary-list').innerHTML = summary.points.map(point => `<li>${point}</li>`).join('');
  $('multi-step-summary-takeaway').textContent = summary.takeaway;
  show('multi-step-summary-section');
}

function handleGoodChoice() {
  state.score = Math.min(getMaxScore(), state.score + PTS_PER_DECISION);
  refreshScore();
  background.updateProgress(state.score, getMaxScore());

  renderGoodScreenContent();
  navigateToScreen('screen-good');

  triggerFlash('green');
  background.flashGreen();
  persistProgress();
}

function showLevelCompletion() {
  const lvl = getActiveLevel();
  const isLastLevel = state.level === getActiveTrack().levels.length - 1;
  const maxScore = getMaxScore();
  if (isLastLevel) {
    state.completed = true;
  }

  hide('good-next-section', 'multi-step-summary-section');
  show('good-final-section');
  $('level-end-text').textContent = lvl.endText;
  $('score-summary').textContent =
    `Wynik po ${lvl.footerName}: ${state.score} / ${maxScore}  ·  ${state.score} pkt łącznie`;
  fillProgressBar(state.score, maxScore);

  toggle('btn-next-level', !isLastLevel);
  toggle('btn-game-complete', isLastLevel);
}

export function nextQuestion() {
  const question = getActiveQuestion();
  if (question.steps) {
    if (state.step < question.steps.length - 1) {
      state.step++;
      renderQuestion();
      navigateToScreen('screen-scenario');
      persistProgress();
      return;
    }

    renderMultiStepSummary();
    navigateToScreen('screen-good', 'screen-good-summary');
    persistProgress();
    return;
  }

  loadQuestion(state.question + 1);
  navigateToScreen('screen-scenario');
  persistProgress();
}

export function continueAfterMultiStepScenario() {
  const isLastQuestion = state.question === getActiveLevel().questions.length - 1;
  if (isLastQuestion) {
    showLevelCompletion();
    navigateToScreen('screen-good', 'screen-good-final');
    persistProgress();
    return;
  }

  hide('multi-step-summary-section');
  loadQuestion(state.question + 1);
  navigateToScreen('screen-scenario');
  persistProgress();
}

export function goToNextLevel() {
  state.question = 0;
  loadLevel(state.level + 1);
  persistProgress();
}

export function retryQuestion() {
  navigateToScreen('screen-scenario');
}

export function resetGame() {
  state.score = 0;
  state.completed = false;
  state.track = 'nonIT';
  state.level = 0;
  state.question = 0;
  state.step = 0;
  refreshScore();
  background.updateProgress(0, getMaxScore());
  hide('btn-path-home');
  navigateToScreen('screen-path');
  saveLocalProgress(createSnapshot());
}

function restoreViewFromState() {
  refreshScore();
  background.updateProgress(state.score, getMaxScore());

  if (state.screen === 'screen-modules') {
    renderModuleSelection();
    show('btn-path-home');
    navigateToScreen('screen-modules');
    return;
  }

  if (
    state.screen === 'screen-scenario' ||
    state.screen === 'screen-bad' ||
    state.screen === 'screen-good' ||
    state.screen === 'screen-good-summary' ||
    state.screen === 'screen-good-final'
  ) {
    applyLevelHeader(getActiveLevel());
    show('btn-path-home');
    resetProgressBar();
    renderQuestion();

    if (state.screen === 'screen-good-summary' && getActiveQuestion().steps) {
      renderMultiStepSummary();
      navigateToScreen('screen-good', 'screen-good-summary');
      return;
    }
    if (state.screen === 'screen-good-final') {
      $('good-desc').innerHTML = getActiveDecision().goodDesc;
      showLevelCompletion();
      navigateToScreen('screen-good', 'screen-good-final');
      return;
    }
    if (state.screen === 'screen-good') {
      renderGoodScreenContent();
      navigateToScreen('screen-good');
      return;
    }

    navigateToScreen('screen-scenario');
    return;
  }

  hide('btn-path-home');
  navigateToScreen('screen-path');
}

export function showLogin() {
  openLoginModal(state.username || '');
}

export async function loginWithName(rawName) {
  const username = rawName.trim();
  if (!username) {
    showToast('Podaj imię lub wybierz grę jako gość.');
    return;
  }

  state.username = username;
  state.guest = false;
  updateUserHeader(username);
  closeLoginModal();

  const preferredTrack = state.screen !== 'screen-path' ? state.track : undefined;
  const remote =
    (preferredTrack && (await fetchRemoteProgress(username, preferredTrack))) ||
    (await fetchRemoteProgress(username));
  if (remote) {
    applySnapshot(remote);
    restoreViewFromState();
    saveLocalProgress(createSnapshot());
    showToast(`Wczytano postęp gracza ${username}.`);
  } else {
    await persistProgress({ silent: true });
    showToast(`Zalogowano jako ${username}.`);
  }
}

export function playAsGuest() {
  state.guest = true;
  closeLoginModal();
  saveLocalProgress(createSnapshot());
}

export async function loadProgressManual() {
  if (!state.username) {
    openLoginModal();
    return;
  }
  const trackFilter = state.screen !== 'screen-path' ? state.track : undefined;
  const remote =
    (trackFilter && (await fetchRemoteProgress(state.username, trackFilter))) ||
    (await fetchRemoteProgress(state.username));
  if (remote) {
    applySnapshot(remote);
    restoreViewFromState();
    saveLocalProgress(createSnapshot());
    showToast('Wczytano postęp z bazy danych.');
    return;
  }

  const local = loadLocalProgress();
  if (local) {
    applySnapshot(local);
    restoreViewFromState();
    showToast('Wczytano postęp lokalny.');
  } else {
    showToast('Brak zapisanego postępu.');
  }
}

export async function saveProgressManual() {
  if (!state.username) {
    openLoginModal();
    return;
  }
  await persistProgress({ silent: false });
}

export function logout() {
  clearLocalProgress();
  state.username = null;
  state.guest = false;
  updateUserHeader(null);
  resetGame();
  clearLocalProgress();
  openLoginModal();
}

export async function init() {
  const local = loadLocalProgress();

  if (local?.username) {
    state.username = local.username;
    updateUserHeader(state.username);
    const localTrack = local.screen && local.screen !== 'screen-path' ? local.track : undefined;
    const remote = localTrack
      ? await fetchRemoteProgress(state.username, localTrack)
      : await fetchRemoteProgress(state.username);
    applySnapshot(remote || local);
    restoreViewFromState();
    saveLocalProgress(createSnapshot());
    return;
  }

  if (local?.guest) {
    state.guest = true;
    updateUserHeader(null);
    applySnapshot(local);
    restoreViewFromState();
    return;
  }

  updateUserHeader(null);
  refreshScore();
  navigateToScreen('screen-path');
  openLoginModal();
}

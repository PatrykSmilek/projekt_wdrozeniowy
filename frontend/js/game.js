import { PTS_PER_DECISION, countDecisions } from './data/index.js';
import {
  state,
  getActiveTrack,
  getActiveLevel,
  getActiveQuestion,
  getActiveDecision,
  getTotalDecisions,
  getMaxScore,
  createSnapshot,
  applySnapshot
} from './state.js';
import {
  loadLocalProgress,
  saveLocalProgress,
  clearLocalProgress,
  fetchRemoteProgress,
  fetchPlayerSummary,
  saveRemoteProgress,
  recordAttempt
} from './api.js';
import { background } from './background.js';
import {
  $,
  formatPolishText,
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

async function persistProgress({ silent = true, resetRun = false } = {}) {
  const snapshot = createSnapshot();
  saveLocalProgress(snapshot);

  if (state.username) {
    const savedRemotely = await saveRemoteProgress(snapshot, { resetRun });
    if (!silent) {
      showToast(savedRemotely ? 'Zapisano postęp w bazie danych.' : 'Zapisano postęp lokalnie (tryb offline).');
    }
  } else if (!silent) {
    showToast('Zapisano postęp lokalnie.');
  }
}

function resetScore() {
  state.score = 0;
  state.wrongAttempts = 0;
  state.missedDecisions = [];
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

function advanceCompletedPendingStep() {
  const { levels } = getActiveTrack();
  const lvl = getActiveLevel();
  const question = getActiveQuestion();

  const finishQuestionOrLevel = () => {
    if (state.question < lvl.questions.length - 1) {
      state.question += 1;
      state.step = 0;
      state.screen = 'screen-scenario';
      return true;
    }
    if (state.level < levels.length - 1) {
      state.level += 1;
      state.question = 0;
      state.step = 0;
      state.screen = 'screen-modules';
      return true;
    }
    state.completed = true;
    state.screen = 'screen-modules-complete';
    return true;
  };

  if (state.screen === 'screen-good') {
    if (question.steps) {
      if (state.step < question.steps.length - 1) {
        state.step += 1;
        state.screen = 'screen-scenario';
        return true;
      }
      return finishQuestionOrLevel();
    }
    return finishQuestionOrLevel();
  }

  if (state.screen === 'screen-good-summary') {
    return finishQuestionOrLevel();
  }

  if (state.screen === 'screen-good-final' || state.screen === 'screen-complete') {
    if (state.level < levels.length - 1) {
      state.level += 1;
      state.question = 0;
      state.step = 0;
      state.screen = 'screen-modules';
      return true;
    }
    state.completed = true;
    state.screen = 'screen-modules-complete';
    return true;
  }

  return false;
}

export async function chooseTrack(track) {
  const normalizedTrack = track === 'it' ? 'it' : 'nonIT';
  const switchingTrack = state.track !== normalizedTrack;
  state.track = normalizedTrack;

  if (state.username) {
    state.level = 0;
    state.question = 0;
    state.step = 0;
    state.completed = false;
    resetScore();

    const remote = await fetchRemoteProgress(state.username, normalizedTrack);
    if (state.track !== normalizedTrack) return;
    if (remote) {
      applySnapshot(remote);
      const advanced = advanceCompletedPendingStep();
      refreshScore();
      background.updateProgress(state.score, getMaxScore());
      if (advanced) {
        await saveRemoteProgress(createSnapshot());
      }
    }
  } else if (switchingTrack) {
    state.level = 0;
    state.question = 0;
    state.step = 0;
    state.completed = false;
    resetScore();
  } else {
    advanceCompletedPendingStep();
    refreshScore();
    background.updateProgress(state.score, getMaxScore());
  }

  const isComplete = state.screen === 'screen-modules-complete';
  renderModuleSelection(isComplete);
  show('btn-path-home');
  navigateToScreen('screen-modules', isComplete ? 'screen-modules-complete' : 'screen-modules');
  saveLocalProgress(createSnapshot());
}

function renderModuleSelection(allDone = false) {
  const list = $('module-list');
  const track = getActiveTrack();
  const maxScore = getMaxScore();

  const trackHeader = state.track === 'it' ? 'ŚCIEŻKA : PERSONEL IT' : 'ŚCIEŻKA : PERSONEL SPOZA IT';
  $('level-label').textContent = trackHeader;
  $('footer-level').textContent = `SHADOW ACCESS \u00b7 ${track.name} \u00b7 Seargin`;
  $('module-track-description').textContent = allDone
    ? `Ścieżka ${track.name} ukończona! Wynik końcowy: ${state.score} / ${maxScore} pkt.`
    : `Ścieżka ${track.name} · przechodź poziomy po kolei od 01 do 0${track.levels.length}.`;
  list.replaceChildren();

  track.levels.forEach((level, index) => {
    const isDone = allDone || index < state.level;
    const isActive = !allDone && index === state.level;
    const inProgress = isActive && (state.question > 0 || state.step > 0);

    const moduleButton = document.createElement('button');
    const status = document.createElement('span');
    const title = document.createElement('span');
    const details = document.createElement('span');

    moduleButton.type = 'button';
    status.className = 'module-choice-status';
    title.className = 'module-choice-title';
    title.textContent = level.label;
    details.className = 'module-choice-details';
    details.textContent = `${level.questions.length} scenariuszy · ${countDecisions(level)} decyzji`;

    if (isDone) {
      moduleButton.className = 'module-choice module-choice-done';
      moduleButton.disabled = true;
      status.textContent = '\u2713 Ukończony';
    } else if (isActive) {
      moduleButton.className = 'module-choice module-choice-active';
      status.textContent = inProgress
        ? `\u25b6 W trakcie · Kontynuuj (Scenariusz ${state.question + 1} / ${level.questions.length})`
        : '\u25b6 Odblokowany · Kliknij, aby rozpocząć';
      moduleButton.addEventListener('click', () => enterActiveLevel());
    } else {
      moduleButton.className = 'module-choice module-choice-locked';
      moduleButton.disabled = true;
      status.textContent = '\ud83d\udd12 Zablokowany · Ukończ poprzedni poziom';
    }

    moduleButton.append(status, title, details);
    list.appendChild(moduleButton);
  });

  const hasProgressToReset =
    allDone || state.level > 0 || state.question > 0 || state.step > 0 || state.score > 0;
  toggle('btn-restart-track', hasProgressToReset);
  toggle('btn-view-summary', allDone);
}

function enterActiveLevel() {
  applyLevelHeader(getActiveLevel());
  background.updateProgress(state.score, getMaxScore());
  refreshScore();
  hide('good-final-section', 'good-next-section', 'multi-step-summary-section');
  resetProgressBar();
  show('btn-path-home');
  renderQuestion();
  navigateToScreen('screen-scenario');
  persistProgress();
}

export function openTrackLevels() {
  advanceCompletedPendingStep();
  const isComplete = state.screen === 'screen-modules-complete';
  renderModuleSelection(isComplete);
  show('btn-path-home');
  navigateToScreen('screen-modules', isComplete ? 'screen-modules-complete' : 'screen-modules');
  persistProgress();
}

export function restartCurrentTrack() {
  state.level = 0;
  state.question = 0;
  state.step = 0;
  state.completed = false;
  resetScore();
  renderModuleSelection(false);
  show('btn-path-home');
  navigateToScreen('screen-modules');
  persistProgress({ resetRun: true });
}

export function returnToPathSelection() {
  if (advanceCompletedPendingStep()) {
    persistProgress();
  }
  $('level-label').textContent = 'WYBÓR ŚCIEŻKI';
  $('footer-level').textContent = 'SHADOW ACCESS \u00b7 Strażnik Infrastruktury \u00b7 Seargin';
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

let activeCorrectChoice = 'A';
let activeChoiceMap = { A: 'A', B: 'B' };
let lastAttemptPromise = Promise.resolve();

function renderDecisionChoices(decision) {
  const swapped = Math.random() < 0.5;
  const optionAText = formatPolishText(swapped ? decision.btnB : decision.btnA);
  const optionBText = formatPolishText(swapped ? decision.btnA : decision.btnB);
  activeChoiceMap = swapped ? { A: 'B', B: 'A' } : { A: 'A', B: 'B' };
  activeCorrectChoice = swapped
    ? (decision.correctBtn === 'A' ? 'B' : 'A')
    : decision.correctBtn;

  $('btn-a').innerHTML = `A \u00a0-\u00a0 ${optionAText}`;
  $('btn-b').innerHTML = `B \u00a0-\u00a0 ${optionBText}`;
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
    ? `<strong class="multi-step-title">${formatPolishText(question.title)}</strong><span class="multi-step-context">${formatPolishText(question.scenarioText)}</span><span class="multi-step-prompt">${formatPolishText(decision.scenarioText)}</span>`
    : formatPolishText(question.scenarioText);

  renderDecisionChoices(decision);

  if (!isMultiStep) {
    $('good-next-button').textContent = 'Następne pytanie →';
  }
}

export function answer(choice) {
  const canonicalChoice = activeChoiceMap[choice] || choice;
  const isCorrect = choice === activeCorrectChoice;
  if (state.username) {
    lastAttemptPromise = recordAttempt({
      username: state.username,
      track: state.track,
      levelIndex: state.level,
      questionIndex: state.question,
      stepIndex: state.step,
      choice: canonicalChoice,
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
  state.wrongAttempts += 1;
  const decisionKey = `${state.level}-${state.question}-${state.step}`;
  if (!state.missedDecisions.includes(decisionKey)) {
    state.missedDecisions.push(decisionKey);
  }
  saveLocalProgress(createSnapshot());

  const decision = getActiveDecision();
  $('bad-event-desc').innerHTML = formatPolishText(decision.badEventDesc);
  $('knowledge-title').innerHTML = decision.knowledgeTitle;
  $('knowledge-text').innerHTML = formatPolishText(decision.knowledgeText);

  navigateToScreen('screen-bad');
  triggerFlash('red');
  background.flashRed();
}

function renderGoodScreenContent() {
  const lvl = getActiveLevel();
  const question = getActiveQuestion();
  const isLastQuestion = state.question === lvl.questions.length - 1;

  $('good-desc').innerHTML = formatPolishText(getActiveDecision().goodDesc);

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
  $('good-desc').innerHTML = formatPolishText(getActiveDecision().goodDesc);
  $('multi-step-summary-intro').textContent = formatPolishText(summary.intro);
  $('multi-step-summary-list').innerHTML = summary.points
    .map(point => `<li>${formatPolishText(point)}</li>`)
    .join('');
  $('multi-step-summary-takeaway').textContent = formatPolishText(summary.takeaway);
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

function applyCompleteStats({ score, maxScore, firstTryCorrect, totalDecisions, wrongAttempts }) {
  const accuracyPct = totalDecisions > 0 ? Math.round((firstTryCorrect / totalDecisions) * 100) : 100;
  const trackLabel = state.track === 'it' ? 'Personel IT' : 'Personel spoza IT';

  $('level-label').textContent = 'PODSUMOWANIE ŚCIEŻKI';
  $('footer-level').textContent = `SHADOW ACCESS \u00b7 ${trackLabel} \u00b7 Seargin`;
  $('complete-track-tag').textContent = `UKOŃCZONO: ${trackLabel.toUpperCase()}`;
  $('complete-stat-score').textContent = `${score} / ${maxScore} pkt`;
  $('complete-stat-accuracy').textContent = `${firstTryCorrect} / ${totalDecisions} (${accuracyPct}%)`;
  $('complete-stat-mistakes').textContent = String(wrongAttempts);

  if (accuracyPct >= 90) {
    $('complete-title').textContent = 'STRAŻNIK INFRASTRUKTURY!';
    $('complete-desc').textContent =
      `Znakomity wynik w ścieżce „${trackLabel}”! Bez trudu rozpoznajesz manipulację, chronisz dane i właściwie reagujesz na incydenty.`;
  } else if (accuracyPct >= 70) {
    $('complete-title').textContent = 'ŚWIADOMY OBROŃCA!';
    $('complete-desc').textContent =
      `Ukończyłeś/aś całą ścieżkę „${trackLabel}” z dobrą skutecznością. Pojedyncze pułapki zostały wychwycone i przeanalizowane.`;
  } else {
    $('complete-title').textContent = 'ŚCIEŻKA ZALICZONA!';
    $('complete-desc').textContent =
      `Wszystkie poziomy ścieżki „${trackLabel}” są za Tobą. Warto powtórzyć ścieżkę, aby poprawić skuteczność decyzji za pierwszym razem.`;
  }
}

async function renderCompleteSummary() {
  const totalDecisions = getTotalDecisions();
  const maxScore = getMaxScore();
  const localFirstTry = Math.max(0, totalDecisions - state.missedDecisions.length);

  applyCompleteStats({
    score: state.score,
    maxScore,
    firstTryCorrect: localFirstTry,
    totalDecisions,
    wrongAttempts: state.wrongAttempts
  });

  if (state.username) {
    const activeTrack = state.track;
    await lastAttemptPromise;
    const summary = await fetchPlayerSummary(state.username, activeTrack);
    if (
      summary &&
      state.track === activeTrack &&
      state.screen === 'screen-complete' &&
      summary.decisions_attempted > 0
    ) {
      const remoteMissed = Math.max(0, summary.decisions_attempted - summary.first_try_correct);
      const mergedFirstTry = Math.max(0, Math.min(localFirstTry, totalDecisions - remoteMissed));
      const mergedWrongAttempts = Math.max(state.wrongAttempts, summary.wrong_attempts);
      applyCompleteStats({
        score: state.score,
        maxScore,
        firstTryCorrect: mergedFirstTry,
        totalDecisions,
        wrongAttempts: mergedWrongAttempts
      });
    }
  }
}

export function openCompleteSummary() {
  state.completed = true;
  show('btn-path-home');
  renderCompleteSummary();
  navigateToScreen('screen-complete');
  persistProgress();
}

export function retryQuestion() {
  renderDecisionChoices(getActiveDecision());
  navigateToScreen('screen-scenario');
}

export function resetGame() {
  state.score = 0;
  state.completed = false;
  state.wrongAttempts = 0;
  state.missedDecisions = [];
  state.level = 0;
  state.question = 0;
  state.step = 0;
  refreshScore();
  background.updateProgress(0, getMaxScore());
  if (state.username) {
    saveRemoteProgress({ ...createSnapshot(), screen: 'screen-modules' }, { resetRun: true });
  }
  $('level-label').textContent = 'WYBÓR ŚCIEŻKI';
  $('footer-level').textContent = 'SHADOW ACCESS \u00b7 Strażnik Infrastruktury \u00b7 Seargin';
  hide('btn-path-home');
  navigateToScreen('screen-path');
  saveLocalProgress(createSnapshot());
}

function restoreViewFromState() {
  refreshScore();
  background.updateProgress(state.score, getMaxScore());

  if (state.screen === 'screen-complete') {
    show('btn-path-home');
    renderCompleteSummary();
    navigateToScreen('screen-complete');
    return;
  }

  if (state.screen === 'screen-modules' || state.screen === 'screen-modules-complete') {
    const isComplete = state.screen === 'screen-modules-complete';
    renderModuleSelection(isComplete);
    show('btn-path-home');
    navigateToScreen('screen-modules', isComplete ? 'screen-modules-complete' : 'screen-modules');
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
      $('good-desc').innerHTML = formatPolishText(getActiveDecision().goodDesc);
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
  state.track = 'nonIT';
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

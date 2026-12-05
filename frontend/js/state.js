import { TRACKS, PTS_PER_DECISION, countDecisions } from './data/index.js';

export const state = {
  username: null,
  guest: false,
  score: 0,
  completed: false,
  wrongAttempts: 0,
  missedDecisions: [],
  track: 'nonIT',
  level: 0,
  question: 0,
  step: 0,
  screen: 'screen-path'
};

export function getActiveTrack() {
  return TRACKS[state.track] || TRACKS.nonIT;
}

export function getActiveLevel() {
  const { levels } = getActiveTrack();
  return levels[Math.min(state.level, levels.length - 1)];
}

export function getActiveQuestion() {
  const { questions } = getActiveLevel();
  return questions[Math.min(state.question, questions.length - 1)];
}

export function getActiveDecision() {
  const question = getActiveQuestion();
  if (!question.steps) return question;
  return question.steps[Math.min(state.step, question.steps.length - 1)];
}

export function getTotalDecisions() {
  return getActiveTrack().levels.reduce((total, level) => total + countDecisions(level), 0);
}

export function getMaxScore() {
  return getTotalDecisions() * PTS_PER_DECISION;
}

export function createSnapshot() {
  return {
    username: state.username,
    guest: state.guest,
    score: state.score,
    maxScore: getMaxScore(),
    completed: state.completed,
    wrongAttempts: state.wrongAttempts,
    missedDecisions: [...state.missedDecisions],
    track: state.track,
    level: state.level,
    question: state.question,
    step: state.step,
    screen: state.screen
  };
}

// Obsługuje zarówno format z localStorage (camelCase), jak i wiersz z PostgreSQL (snake_case).
export function applySnapshot(raw) {
  if (!raw) return;

  state.track = raw.track === 'it' ? 'it' : 'nonIT';
  const { levels } = getActiveTrack();

  const rawLevel = raw.level ?? raw.current_level ?? 0;
  state.level = Math.max(0, Math.min(Number(rawLevel) || 0, levels.length - 1));

  const { questions } = getActiveLevel();
  const rawQuestion = raw.question ?? raw.current_question ?? 0;
  state.question = Math.max(0, Math.min(Number(rawQuestion) || 0, questions.length - 1));

  const activeQuestion = getActiveQuestion();
  const maxStep = activeQuestion.steps ? activeQuestion.steps.length - 1 : 0;
  const rawStep = raw.step ?? raw.current_step ?? 0;
  state.step = Math.max(0, Math.min(Number(rawStep) || 0, maxStep));

  const rawScore = raw.score ?? raw.security_score ?? 0;
  state.score = Math.max(0, Math.min(Number(rawScore) || 0, getMaxScore()));

  state.wrongAttempts = Number.isInteger(raw.wrongAttempts) && raw.wrongAttempts >= 0 ? raw.wrongAttempts : 0;
  state.missedDecisions = Array.isArray(raw.missedDecisions) ? [...raw.missedDecisions] : [];
  state.completed = Boolean(raw.completed);
  state.screen = raw.screen || raw.current_screen || 'screen-path';
}

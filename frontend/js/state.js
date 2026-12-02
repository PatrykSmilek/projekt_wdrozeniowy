// Stan rozgrywki i funkcje pomocnicze do odczytu oraz serializacji aktywnej sesji.
import { TRACKS, PTS_PER_DECISION, countDecisions } from './data/index.js';

export const state = {
  username: null,
  guest: false,
  score: 0,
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

// Dla pytań wieloetapowych zwraca bieżący krok, w pozostałych przypadkach samo pytanie.
export function getActiveDecision() {
  const question = getActiveQuestion();
  if (!question.steps) return question;
  return question.steps[Math.min(state.step, question.steps.length - 1)];
}

export function getMaxScore() {
  const decisions = getActiveTrack().levels.reduce((total, level) => total + countDecisions(level), 0);
  return decisions * PTS_PER_DECISION;
}

export function createSnapshot() {
  return {
    username: state.username,
    guest: state.guest,
    score: state.score,
    track: state.track,
    level: state.level,
    question: state.question,
    step: state.step,
    screen: state.screen
  };
}

// Przyjmuje dane zarówno z localStorage, jak i z odpowiedzi API (snake_case).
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

  state.screen = raw.screen || raw.current_screen || 'screen-path';
}

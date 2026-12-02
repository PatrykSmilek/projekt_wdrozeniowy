// Stan rozgrywki i funkcje pomocnicze do odczytu aktywnej ścieżki / poziomu / decyzji.
import { TRACKS, PTS_PER_DECISION, countDecisions } from './data/index.js';

export const state = {
  score: 0,
  track: 'nonIT',
  level: 0,
  question: 0,
  step: 0
};

export function getActiveTrack() {
  return TRACKS[state.track] || TRACKS.nonIT;
}

export function getActiveLevel() {
  const { levels } = getActiveTrack();
  return levels[Math.min(state.level, levels.length - 1)];
}

export function getActiveQuestion() {
  return getActiveLevel().questions[state.question];
}

// Dla pytań wieloetapowych zwraca bieżący krok, w pozostałych przypadkach samo pytanie.
export function getActiveDecision() {
  const question = getActiveQuestion();
  return question.steps ? question.steps[state.step] : question;
}

export function getMaxScore() {
  const decisions = getActiveTrack().levels.reduce((total, level) => total + countDecisions(level), 0);
  return decisions * PTS_PER_DECISION;
}

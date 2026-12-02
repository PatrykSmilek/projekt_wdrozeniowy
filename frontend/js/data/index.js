// Rejestr ścieżek gry. Nowy moduł dodajesz w levels-*.js, a nową ścieżkę tutaj.
import { NON_IT_LEVELS } from './levels-nonit.js';
import { IT_LEVELS } from './levels-it.js';

export const TRACKS = {
  nonIT: { name: 'non-IT', levels: NON_IT_LEVELS },
  it: { name: 'IT', levels: IT_LEVELS }
};

export const PTS_PER_DECISION = 10;

// Pytanie wieloetapowe (z polem `steps`) liczy się jako tyle decyzji, ile ma kroków.
export function countDecisions(level) {
  return level.questions.reduce(
    (total, question) => total + (question.steps ? question.steps.length : 1),
    0
  );
}

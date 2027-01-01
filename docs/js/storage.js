// Stores the teams, the unfinished game and the questions already seen on this device.
import { getQuestion } from './game.js';
import { convertLegacyData } from './legacy-storage.js';

const STORAGE_KEY = 'mano-a-mano-v2';
const LEGACY_KEY = 'mano-a-mano-v1';
const PHASES = ['hand', 'question', 'steal', 'resolved'];

const parseObject = (json) => {
  const data = JSON.parse(json);
  return data && typeof data === 'object' ? data : null;
};

export function load() {
  try {
    const current = parseObject(localStorage.getItem(STORAGE_KEY));
    if (current) return current;
    const legacy = parseObject(localStorage.getItem(LEGACY_KEY));
    return legacy ? convertLegacyData(legacy) : {};
  } catch (error) {
    console.warn('Could not read saved data', error);
    return {};
  }
}

export function save(changes) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...load(), ...changes }));
    localStorage.removeItem(LEGACY_KEY);
  } catch (error) {
    console.warn('Could not save; the game goes on but cannot be resumed later', error);
  }
}

/** If the question was edited after saving, its options no longer match. */
function isCardCurrent(card) {
  const question = getQuestion(card?.id);
  if (!question || !Array.isArray(card.options)) return false;
  const current = [question.correct, ...question.wrong];
  return card.options.length === current.length && current.every((option) => card.options.includes(option));
}

/** Rejects games that are damaged or use questions that no longer exist. */
export function getSavedGame({ game } = {}) {
  const isValid =
    game &&
    PHASES.includes(game.phase) &&
    Array.isArray(game.teams) &&
    Array.isArray(game.hand) &&
    Array.isArray(game.used) &&
    Array.isArray(game.seen) &&
    game.hand.length === 3 &&
    game.hand.every(getQuestion) &&
    (game.phase === 'hand' || isCardCurrent(game.card));
  return isValid ? game : null;
}

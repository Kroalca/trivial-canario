// Game rules. Pure functions: each takes a game and returns a new one.
import { QUESTIONS } from './questions/index.js';

export const MIN_TEAMS = 2;
export const MAX_TEAMS = 6;
export const LEVELS = Object.freeze({
  easy: { name: 'Fácil', points: 10, notches: 1 },
  medium: { name: 'Media', points: 20, notches: 2 },
  hard: { name: 'Difícil', points: 30, notches: 3 },
});

const QUESTION_BY_ID = new Map(QUESTIONS.map((q) => [q.id, q]));
export const getQuestion = (id) => QUESTION_BY_ID.get(id);

const pickOne = (list, random) => list[Math.floor(random() * list.length)];

const shuffle = (list, random) =>
  list
    .map((value) => ({ value, order: random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ value }) => value);

const totalTurns = (game) => game.teams.length * game.rounds;
export const turnTeam = (game) => game.turn % game.teams.length;
export const currentRound = (game) => Math.floor(game.turn / game.teams.length) + 1;
export const isLastRound = (game) => currentRound(game) === game.rounds;
export const answeringTeam = (game) =>
  game.phase === 'steal' ? (turnTeam(game) + 1) % game.teams.length : turnTeam(game);

export const cardPoints = (game, id) => LEVELS[getQuestion(id).level].points * (isLastRound(game) ? 2 : 1);
export const pointsAtStake = (game) => cardPoints(game, game.card.id) / (game.phase === 'steal' ? 2 : 1);

/** One card per level. Prefers different topics and questions that have not come up yet. */
function deal(used, seen, random) {
  return Object.keys(LEVELS).reduce((hand, level) => {
    const available = QUESTIONS.filter((q) => q.level === level && !used.includes(q.id));
    const topicsInHand = hand.map((id) => getQuestion(id).topic);
    const otherTopics = available.filter((q) => !topicsInHand.includes(q.topic));
    const unseen = (list) => list.filter((q) => !seen.includes(q.id));
    const pool = [unseen(otherTopics), unseen(available), otherTopics, available].find((p) => p.length > 0);
    const topic = pickOne([...new Set(pool.map((q) => q.topic))], random);
    return [...hand, pickOne(pool.filter((q) => q.topic === topic), random).id];
  }, []);
}

export function createGame({ names, rounds, seconds }, random = Math.random, seen = []) {
  if (names.length < MIN_TEAMS || names.length > MAX_TEAMS) {
    throw new RangeError(`A game needs ${MIN_TEAMS} to ${MAX_TEAMS} teams`);
  }
  return {
    teams: names.map((name) => ({ name, points: 0, hits: 0 })),
    rounds,
    seconds,
    turn: 0,
    phase: 'hand',
    hand: deal([], seen, random),
    card: null,
    result: null,
    used: [],
    seen,
  };
}

export function chooseCard(game, position, random = Math.random) {
  const id = game.hand[position];
  if (game.phase !== 'hand' || !id) return game;
  const { correct, wrong } = getQuestion(id);
  return {
    ...game,
    phase: 'question',
    card: { id, options: shuffle([correct, ...wrong], random), discarded: null },
    used: [...game.used, id],
  };
}

/** `index` is the chosen option, or null when time ran out. */
export function answer(game, index) {
  const awaitingAnswer = game.phase === 'question' || game.phase === 'steal';
  if (!awaitingAnswer || (index !== null && index === game.card.discarded)) return game;

  const isCorrect = index !== null && game.card.options[index] === getQuestion(game.card.id).correct;
  if (!isCorrect && game.phase === 'question') {
    return { ...game, phase: 'steal', card: { ...game.card, discarded: index } };
  }

  const team = isCorrect ? answeringTeam(game) : null;
  const points = isCorrect ? pointsAtStake(game) : 0;
  return {
    ...game,
    phase: 'resolved',
    result: { team, points, chosen: index },
    teams: game.teams.map((t, i) =>
      i === team ? { ...t, points: t.points + points, hits: t.hits + 1 } : t
    ),
  };
}

export function nextTurn(game, random = Math.random) {
  if (game.phase !== 'resolved') return game;
  const turn = game.turn + 1;
  const base = { ...game, turn, card: null, result: null, hand: [] };
  if (turn >= totalTurns(game)) return { ...base, phase: 'final' };
  return { ...base, phase: 'hand', hand: deal(game.used, game.seen, random) };
}

export const standings = (game) =>
  game.teams
    .map((team) => ({ ...team, rank: 1 + game.teams.filter((other) => other.points > team.points).length }))
    .toSorted((a, b) => a.rank - b.rank);

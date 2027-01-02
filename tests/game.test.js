import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { QUESTIONS } from '../docs/js/questions/index.js';
import {
  answer, answeringTeam, chooseCard, createGame, getQuestion, isLastRound,
  nextTurn, pointsAtStake, standings, turnTeam,
} from '../docs/js/game.js';

const random = () => 0.42;
const newGame = (options = {}) =>
  createGame({ names: ['Ana', 'Beto', 'Caro'], rounds: 4, seconds: 0, ...options }, random);
const rightIndex = (game) => game.card.options.indexOf(getQuestion(game.card.id).correct);
const wrongIndex = (game) =>
  game.card.options.findIndex((o, i) => o !== getQuestion(game.card.id).correct && i !== game.card.discarded);

test('the bank has 14 topics with at least 10 well-formed, unique questions per level', () => {
  assert.equal(new Set(QUESTIONS.map((q) => `${q.text}${q.image}${q.audio}`)).size, QUESTIONS.length);
  for (const q of QUESTIONS) {
    assert.equal(new Set([q.correct, ...q.wrong]).size, 4, q.text);
    assert.ok(q.fact.length > 0, q.text);
  }
  const groups = Map.groupBy(QUESTIONS, (q) => `${q.topic}-${q.level}`);
  assert.equal(groups.size, 42);
  for (const group of groups.values()) assert.ok(group.length >= 10);
});

test('every topic has picture questions, and every picture exists and is credited', () => {
  const images = new URL('../docs/images/', import.meta.url);
  const credits = readFileSync(new URL('../docs/credits.html', import.meta.url), 'utf8');
  const withPicture = QUESTIONS.filter((q) => q.image);
  assert.equal(new Set(withPicture.map((q) => q.topic)).size, 14);
  for (const { image } of withPicture) assert.ok(existsSync(new URL(image, images)), image);
  for (const photo of readdirSync(new URL('photos/', images))) {
    assert.ok(withPicture.some((q) => q.image === `photos/${photo}`), `unused ${photo}`);
    assert.ok(credits.includes(`data-file="${photo}"`), `uncredited ${photo}`);
  }
});

test('music has listening questions at every level, and every clip exists and is credited', () => {
  const clips = new URL('../docs/audio/', import.meta.url);
  const credits = readFileSync(new URL('../docs/credits.html', import.meta.url), 'utf8');
  const withAudio = QUESTIONS.filter((q) => q.audio);
  assert.deepEqual([...new Set(withAudio.map((q) => `${q.topic}-${q.level}`))], ['music-easy', 'music-medium', 'music-hard']);
  for (const { audio } of withAudio) assert.ok(existsSync(new URL(audio, clips)), audio);
  for (const clip of readdirSync(clips)) {
    assert.ok(withAudio.some((q) => q.audio === clip), `unused ${clip}`);
    assert.ok(credits.includes(`data-file="${clip}"`), `uncredited ${clip}`);
  }
});

test('deals one card per level, each from a different topic', () => {
  const hand = newGame().hand.map(getQuestion);
  assert.deepEqual(hand.map((q) => q.level), ['easy', 'medium', 'hard']);
  assert.equal(new Set(hand.map((q) => q.topic)).size, 3);
});

test('rejects fewer than 2 or more than 6 teams', () => {
  assert.throws(() => newGame({ names: ['Solo'] }), RangeError);
  assert.throws(() => newGame({ names: Array(7).fill('x') }), RangeError);
});

test('a correct answer adds the card points without changing the previous state', () => {
  const before = chooseCard(newGame(), 2, random);
  const after = answer(before, rightIndex(before));
  assert.equal(after.teams[0].points, 30);
  assert.equal(before.teams[0].points, 0);
  assert.equal(after.phase, 'resolved');
});

test('a wrong answer lets the next team steal for half the points', () => {
  const game = chooseCard(newGame(), 1, random);
  const steal = answer(game, wrongIndex(game));
  assert.equal(steal.phase, 'steal');
  assert.equal(answeringTeam(steal), 1);
  assert.equal(pointsAtStake(steal), 10);
  const end = answer(steal, rightIndex(steal));
  assert.deepEqual(end.teams.map((t) => t.points), [0, 10, 0]);
});

test('the discarded answer cannot be chosen again when stealing', () => {
  const game = chooseCard(newGame(), 0, random);
  const steal = answer(game, wrongIndex(game));
  assert.equal(answer(steal, steal.card.discarded), steal);
});

test('when both teams miss, nobody scores and the turn passes', () => {
  const game = chooseCard(newGame(), 0, random);
  const steal = answer(game, null);
  const end = answer(steal, wrongIndex(steal));
  assert.equal(end.result.team, null);
  assert.deepEqual(end.teams.map((t) => t.points), [0, 0, 0]);
  assert.equal(turnTeam(nextTurn(end, random)), 1);
});

test('the last round is worth double', () => {
  const game = { ...newGame(), turn: 9 };
  assert.ok(isLastRound(game));
  const asking = chooseCard(game, 2, random);
  assert.equal(answer(asking, rightIndex(asking)).teams[0].points, 60);
});

test('ignores actions outside their phase', () => {
  const game = newGame();
  assert.equal(answer(game, 0), game);
  assert.equal(nextTurn(game, random), game);
  const asking = chooseCard(game, 0, random);
  assert.equal(chooseCard(asking, 1, random), asking);
});

test('the longest game, always picking hard, ends without repeating a question', () => {
  let game = newGame({ names: ['a', 'b', 'c', 'd', 'e', 'f'], rounds: 10 });
  const asked = [];
  while (game.phase !== 'final') {
    game = chooseCard(game, 2, Math.random);
    asked.push(game.card.id);
    game = nextTurn(answer(game, rightIndex(game)), Math.random);
  }
  assert.equal(asked.length, 60);
  assert.equal(new Set(asked).size, 60);
});

test('avoids questions seen in earlier games while others remain', () => {
  const seen = QUESTIONS.filter((q) => !q.id.endsWith('-7')).map((q) => q.id);
  const game = createGame({ names: ['a', 'b'], rounds: 4, seconds: 0 }, Math.random, seen);
  assert.ok(game.hand.every((id) => id.endsWith('-7')));
});

test('tied teams share the same rank', () => {
  const teams = [['a', 10], ['b', 40], ['c', 40]].map(([name, points]) => ({ name, points, hits: 0 }));
  assert.deepEqual(standings({ teams }).map((t) => [t.name, t.rank]), [['b', 1], ['c', 1], ['a', 3]]);
});

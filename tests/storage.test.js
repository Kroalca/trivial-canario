import test from 'node:test';
import assert from 'node:assert/strict';
import { getSavedGame } from '../docs/js/storage.js';
import { convertLegacyData } from '../docs/js/legacy-storage.js';
import { chooseCard, createGame, getQuestion } from '../docs/js/game.js';

const newGame = () => createGame({ names: ['a', 'b'], rounds: 4, seconds: 0 });

test('restores a valid game from both the hand and the question', () => {
  const game = newGame();
  const asking = chooseCard(game, 0);
  assert.equal(getSavedGame({ game }), game);
  assert.equal(getSavedGame({ game: asking }), asking);
});

test('rejects games that are empty, damaged or hold outdated options', () => {
  const asking = chooseCard(newGame(), 0);
  assert.equal(getSavedGame({}), null);
  assert.equal(getSavedGame({ game: { ...newGame(), hand: ['missing', 'x', 'y'] } }), null);
  assert.equal(getSavedGame({ game: { ...asking, card: { ...asking.card, options: ['a', 'b', 'c', 'd'] } } }), null);
});

test('converts settings and seen questions saved by the first release', () => {
  const topics = ['canarias', 'espana', 'futbol', 'espectaculo', 'ciencia', 'costumbres', 'videojuegos'];
  const vistas = topics.flatMap((topic) => ['facil', 'media', 'dificil'].map((level) => `${topic}-${level}-3`));
  const ajustes = { cuantos: 3, nombres: ['Ana', 'Beto', 'Caro', '', '', ''], rondas: 10, segundos: 30 };

  const { settings, seen } = convertLegacyData({ ajustes, vistas, partida: { fase: 'mano' } });

  assert.deepEqual(settings, { teamCount: 3, names: ajustes.nombres, rounds: 10, seconds: 30 });
  assert.equal(new Set(seen).size, 18); // The old film, TV and music topic no longer exists.
  assert.ok(seen.every(getQuestion));
  assert.deepEqual(convertLegacyData({}), {});
});

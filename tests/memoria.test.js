import test from 'node:test';
import assert from 'node:assert/strict';
import { partidaGuardada } from '../docs/js/memoria.js';
import { crearPartida, elegirCarta } from '../docs/js/partida.js';

const nueva = () => crearPartida({ nombres: ['a', 'b'], rondas: 4, segundos: 0 });

test('recupera una partida válida en la mano y en la pregunta', () => {
  const p = nueva();
  const q = elegirCarta(p, 0);
  assert.equal(partidaGuardada({ partida: p }), p);
  assert.equal(partidaGuardada({ partida: q }), q);
});

test('descarta partidas vacías, dañadas o con opciones antiguas', () => {
  const q = elegirCarta(nueva(), 0);
  assert.equal(partidaGuardada({}), null);
  assert.equal(partidaGuardada({ partida: { ...nueva(), mano: ['no-existe', 'x', 'y'] } }), null);
  assert.equal(partidaGuardada({ partida: { ...q, carta: { ...q.carta, opciones: ['a', 'b', 'c', 'd'] } } }), null);
});

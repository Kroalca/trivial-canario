import test from 'node:test';
import assert from 'node:assert/strict';
import { PREGUNTAS } from '../docs/js/preguntas/index.js';
import {
  clasificacion, crearPartida, elegirCarta, equipoDeTurno, equipoQueResponde,
  esUltimaRonda, preguntaDe, puntosEnJuego, responder, siguienteTurno,
} from '../docs/js/partida.js';

const azar = () => 0.42;
const nueva = (opciones = {}) =>
  crearPartida({ nombres: ['Ana', 'Beto', 'Caro'], rondas: 4, segundos: 0, ...opciones }, azar);
const buena = (p) => p.carta.opciones.indexOf(preguntaDe(p.carta.id).correcta);
const mala = (p) => p.carta.opciones.findIndex((o, i) => o !== preguntaDe(p.carta.id).correcta && i !== p.carta.descartada);

test('el banco tiene 10 preguntas por tema y nivel, sin repetir y bien formadas', () => {
  assert.equal(PREGUNTAS.length, 180);
  assert.equal(new Set(PREGUNTAS.map((p) => p.texto)).size, 180);
  for (const p of PREGUNTAS) {
    assert.equal(new Set([p.correcta, ...p.falsas]).size, 4, p.texto);
    assert.ok(p.dato.length > 0, p.texto);
  }
  const grupos = Map.groupBy(PREGUNTAS, (p) => `${p.tema}-${p.nivel}`);
  assert.equal(grupos.size, 18);
  for (const grupo of grupos.values()) assert.equal(grupo.length, 10);
});

test('reparte una carta de cada nivel con temas distintos', () => {
  const mano = nueva().mano.map(preguntaDe);
  assert.deepEqual(mano.map((p) => p.nivel), ['facil', 'media', 'dificil']);
  assert.equal(new Set(mano.map((p) => p.tema)).size, 3);
});

test('rechaza menos de 2 o más de 6 equipos', () => {
  assert.throws(() => nueva({ nombres: ['Sola'] }), RangeError);
  assert.throws(() => nueva({ nombres: Array(7).fill('x') }), RangeError);
});

test('acertar suma los puntos de la carta y no altera el estado anterior', () => {
  const antes = elegirCarta(nueva(), 2, azar);
  const despues = responder(antes, buena(antes));
  assert.equal(despues.equipos[0].puntos, 30);
  assert.equal(antes.equipos[0].puntos, 0);
  assert.equal(despues.fase, 'resuelta');
});

test('fallar da rebote al siguiente equipo por la mitad de puntos', () => {
  const p = elegirCarta(nueva(), 1, azar);
  const rebote = responder(p, mala(p));
  assert.equal(rebote.fase, 'rebote');
  assert.equal(equipoQueResponde(rebote), 1);
  assert.equal(puntosEnJuego(rebote), 10);
  const fin = responder(rebote, buena(rebote));
  assert.deepEqual(fin.equipos.map((e) => e.puntos), [0, 10, 0]);
});

test('en el rebote no se puede repetir la respuesta descartada', () => {
  const p = elegirCarta(nueva(), 0, azar);
  const rebote = responder(p, mala(p));
  assert.equal(responder(rebote, rebote.carta.descartada), rebote);
});

test('si fallan los dos, nadie suma y se pasa de turno', () => {
  const p = elegirCarta(nueva(), 0, azar);
  const rebote = responder(p, null);
  const fin = responder(rebote, mala(rebote));
  assert.equal(fin.resultado.equipo, null);
  assert.deepEqual(fin.equipos.map((e) => e.puntos), [0, 0, 0]);
  assert.equal(equipoDeTurno(siguienteTurno(fin, azar)), 1);
});

test('la última ronda vale doble', () => {
  const p = { ...nueva(), turno: 9 };
  assert.ok(esUltimaRonda(p));
  const q = elegirCarta(p, 2, azar);
  assert.equal(responder(q, buena(q)).equipos[0].puntos, 60);
});

test('ignora acciones fuera de fase', () => {
  const p = nueva();
  assert.equal(responder(p, 0), p);
  assert.equal(siguienteTurno(p, azar), p);
  const q = elegirCarta(p, 0, azar);
  assert.equal(elegirCarta(q, 1, azar), q);
});

test('la partida más larga, siempre a la difícil, termina sin repetir pregunta', () => {
  let p = nueva({ nombres: ['a', 'b', 'c', 'd', 'e', 'f'], rondas: 10 });
  const salidas = [];
  while (p.fase !== 'final') {
    p = elegirCarta(p, 2, Math.random);
    salidas.push(p.carta.id);
    p = siguienteTurno(responder(p, buena(p)), Math.random);
  }
  assert.equal(salidas.length, 60);
  assert.equal(new Set(salidas).size, 60);
});

test('evita las preguntas vistas en partidas anteriores mientras queden otras', () => {
  const vistas = PREGUNTAS.filter((p) => !p.id.endsWith('-7')).map((p) => p.id);
  const p = crearPartida({ nombres: ['a', 'b'], rondas: 4, segundos: 0 }, Math.random, vistas);
  assert.ok(p.mano.every((id) => id.endsWith('-7')));
});

test('la clasificación comparte puesto en los empates', () => {
  const equipos = [['a', 10], ['b', 40], ['c', 40]].map(([nombre, puntos]) => ({ nombre, puntos, aciertos: 0 }));
  assert.deepEqual(clasificacion({ equipos }).map((e) => [e.nombre, e.puesto]), [['b', 1], ['c', 1], ['a', 3]]);
});

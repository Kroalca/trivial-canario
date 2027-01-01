// Reglas del juego. Funciones puras: reciben una partida y devuelven otra nueva.
import { PREGUNTAS } from './preguntas/index.js';

export const MIN_EQUIPOS = 2;
export const MAX_EQUIPOS = 6;
export const NIVELES = Object.freeze({
  facil: { nombre: 'Fácil', puntos: 10, pinta: 1 },
  media: { nombre: 'Media', puntos: 20, pinta: 2 },
  dificil: { nombre: 'Difícil', puntos: 30, pinta: 3 },
});

const PREGUNTA_POR_ID = new Map(PREGUNTAS.map((p) => [p.id, p]));
export const preguntaDe = (id) => PREGUNTA_POR_ID.get(id);

const elegirUna = (lista, azar) => lista[Math.floor(azar() * lista.length)];

const barajar = (lista, azar) =>
  lista
    .map((valor) => ({ valor, orden: azar() }))
    .sort((a, b) => a.orden - b.orden)
    .map(({ valor }) => valor);

const totalTurnos = (p) => p.equipos.length * p.rondas;
export const equipoDeTurno = (p) => p.turno % p.equipos.length;
export const rondaActual = (p) => Math.floor(p.turno / p.equipos.length) + 1;
export const esUltimaRonda = (p) => rondaActual(p) === p.rondas;
export const equipoQueResponde = (p) =>
  p.fase === 'rebote' ? (equipoDeTurno(p) + 1) % p.equipos.length : equipoDeTurno(p);

export const puntosDeCarta = (p, id) => NIVELES[preguntaDe(id).nivel].puntos * (esUltimaRonda(p) ? 2 : 1);
export const puntosEnJuego = (p) => puntosDeCarta(p, p.carta.id) / (p.fase === 'rebote' ? 2 : 1);

/** Una carta de cada nivel. Prefiere temas distintos y preguntas que no hayan salido. */
function repartir(usadas, vistas, azar) {
  return Object.keys(NIVELES).reduce((mano, nivel) => {
    const libres = PREGUNTAS.filter((q) => q.nivel === nivel && !usadas.includes(q.id));
    const temasEnMano = mano.map((id) => preguntaDe(id).tema);
    const deOtroTema = libres.filter((q) => !temasEnMano.includes(q.tema));
    const nuevas = (lista) => lista.filter((q) => !vistas.includes(q.id));
    const grupo = [nuevas(deOtroTema), nuevas(libres), deOtroTema, libres].find((g) => g.length > 0);
    const tema = elegirUna([...new Set(grupo.map((q) => q.tema))], azar);
    return [...mano, elegirUna(grupo.filter((q) => q.tema === tema), azar).id];
  }, []);
}

export function crearPartida({ nombres, rondas, segundos }, azar = Math.random, vistas = []) {
  if (nombres.length < MIN_EQUIPOS || nombres.length > MAX_EQUIPOS) {
    throw new RangeError(`Hacen falta de ${MIN_EQUIPOS} a ${MAX_EQUIPOS} equipos`);
  }
  return {
    equipos: nombres.map((nombre) => ({ nombre, puntos: 0, aciertos: 0 })),
    rondas,
    segundos,
    turno: 0,
    fase: 'mano',
    mano: repartir([], vistas, azar),
    carta: null,
    resultado: null,
    usadas: [],
    vistas,
  };
}

export function elegirCarta(p, posicion, azar = Math.random) {
  const id = p.mano[posicion];
  if (p.fase !== 'mano' || !id) return p;
  const { correcta, falsas } = preguntaDe(id);
  return {
    ...p,
    fase: 'pregunta',
    carta: { id, opciones: barajar([correcta, ...falsas], azar), descartada: null },
    usadas: [...p.usadas, id],
  };
}

/** `indice` es la opción elegida, o null si se acabó el tiempo. */
export function responder(p, indice) {
  const esperaRespuesta = p.fase === 'pregunta' || p.fase === 'rebote';
  if (!esperaRespuesta || (indice !== null && indice === p.carta.descartada)) return p;

  const acierto = indice !== null && p.carta.opciones[indice] === preguntaDe(p.carta.id).correcta;
  if (!acierto && p.fase === 'pregunta') {
    return { ...p, fase: 'rebote', carta: { ...p.carta, descartada: indice } };
  }

  const equipo = acierto ? equipoQueResponde(p) : null;
  const puntos = acierto ? puntosEnJuego(p) : 0;
  return {
    ...p,
    fase: 'resuelta',
    resultado: { equipo, puntos, elegida: indice },
    equipos: p.equipos.map((e, i) =>
      i === equipo ? { ...e, puntos: e.puntos + puntos, aciertos: e.aciertos + 1 } : e
    ),
  };
}

export function siguienteTurno(p, azar = Math.random) {
  if (p.fase !== 'resuelta') return p;
  const turno = p.turno + 1;
  const base = { ...p, turno, carta: null, resultado: null, mano: [] };
  if (turno >= totalTurnos(p)) return { ...base, fase: 'final' };
  return { ...base, fase: 'mano', mano: repartir(p.usadas, p.vistas, azar) };
}

export const clasificacion = (p) =>
  p.equipos
    .map((e) => ({ ...e, puesto: 1 + p.equipos.filter((otro) => otro.puntos > e.puntos).length }))
    .toSorted((a, b) => a.puesto - b.puesto);

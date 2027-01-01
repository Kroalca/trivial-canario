// Guarda en este dispositivo los equipos, la partida a medias y las preguntas ya vistas.
import { preguntaDe } from './partida.js';

const CLAVE = 'mano-a-mano-v1';
const FASES = ['mano', 'pregunta', 'rebote', 'resuelta'];

export function leer() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE));
    return datos && typeof datos === 'object' ? datos : {};
  } catch (error) {
    console.warn('No se pudo leer lo guardado', error);
    return {};
  }
}

export function guardar(cambios) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify({ ...leer(), ...cambios }));
  } catch (error) {
    console.warn('No se pudo guardar; la partida sigue, pero no se podrá retomar', error);
  }
}

/** Si la pregunta se editó después de guardar, sus opciones ya no coinciden. */
function cartaVigente(carta) {
  const pregunta = preguntaDe(carta?.id);
  if (!pregunta || !Array.isArray(carta.opciones)) return false;
  const actuales = [pregunta.correcta, ...pregunta.falsas];
  return carta.opciones.length === actuales.length && actuales.every((o) => carta.opciones.includes(o));
}

/** Descarta partidas dañadas o con preguntas que ya no existen. */
export function partidaGuardada({ partida } = {}) {
  const valida =
    partida &&
    FASES.includes(partida.fase) &&
    Array.isArray(partida.equipos) &&
    Array.isArray(partida.mano) &&
    Array.isArray(partida.usadas) &&
    Array.isArray(partida.vistas) &&
    partida.mano.length === 3 &&
    partida.mano.every(preguntaDe) &&
    (partida.fase === 'mano' || cartaVigente(partida.carta));
  return valida ? partida : null;
}

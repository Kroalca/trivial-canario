import canarias from './canarias.js';
import espana from './espana.js';
import futbol from './futbol.js';
import espectaculo from './espectaculo.js';
import ciencia from './ciencia.js';
import costumbres from './costumbres.js';
import videojuegos from './videojuegos.js';

const TEMAS = { canarias, espana, futbol, espectaculo, ciencia, costumbres, videojuegos };

const crearPregunta = (tema, nivel) => ([texto, [correcta, ...falsas], dato], indice) =>
  Object.freeze({ id: `${tema}-${nivel}-${indice}`, tema, nivel, texto, correcta, falsas, dato });

export const PREGUNTAS = Object.freeze(
  Object.entries(TEMAS).flatMap(([tema, niveles]) =>
    Object.entries(niveles).flatMap(([nivel, filas]) => filas.map(crearPregunta(tema, nivel)))
  )
);

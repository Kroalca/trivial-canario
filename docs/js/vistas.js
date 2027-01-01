// Cada función devuelve el HTML de una pantalla. Los nombres pasan siempre por `limpio`.
import { ICONOS, TEMAS } from './dibujos.js';
import {
  MAX_EQUIPOS, MIN_EQUIPOS, NIVELES, clasificacion, equipoQueResponde, esUltimaRonda,
  preguntaDe, puntosDeCarta, puntosEnJuego, rondaActual,
} from './partida.js';

const ENTIDADES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const limpio = (texto) => String(texto).replace(/[&<>"']/g, (c) => ENTIDADES[c]);

const LETRAS = ['A', 'B', 'C', 'D'];
const RONDAS = [[4, 'Corta', '4 rondas'], [6, 'Normal', '6 rondas'], [10, 'Larga', '10 rondas']];
const RELOJ = [[0, 'Sin reloj', ''], [60, '60 s', ''], [30, '30 s', '']];

const pinta = (nivel) => {
  const cortes = '<i></i>'.repeat(NIVELES[nivel].pinta);
  return `<span class="pinta arriba" aria-hidden="true">${cortes}</span><span class="pinta abajo" aria-hidden="true">${cortes}</span>`;
};

const selector = (nombre, titulo, opciones, elegido) => `
  <fieldset class="selector">
    <legend>${titulo}</legend>
    <div class="selector-opciones">${opciones.map(([valor, texto, detalle]) => `
      <label><input type="radio" name="${nombre}" value="${valor}" ${valor === elegido ? 'checked' : ''}>
        <span>${texto}${detalle ? `<small>${detalle}</small>` : ''}</span></label>`).join('')}
    </div>
  </fieldset>`;

const abanico = () => `
  <ul class="abanico" style="--centro:${(Object.keys(TEMAS).length - 1) / 2}" aria-label="Temas del juego">${Object.values(TEMAS).map(({ nombre, dibujo }, i) => `
    <li class="naipe" style="--i:${i}">${pinta(['facil', 'media', 'dificil'][i % 3])}${dibujo}<span>${nombre}</span></li>`).join('')}
  </ul>`;

export function portada(ajustes, guardada) {
  const cuantos = Array.from({ length: MAX_EQUIPOS - MIN_EQUIPOS + 1 }, (_, i) => [i + MIN_EQUIPOS, i + MIN_EQUIPOS]);
  return `
  <div class="portada">
    ${abanico()}
    <header>
      <h1 tabindex="-1">Mano a mano</h1>
      <p>El trivial canario para jugar en familia. En cada turno salen tres cartas: cuanto más difícil la que elijas, más puntos te llevas.</p>
      ${guardada ? `<div class="retomar"><p>Hay una partida a medias, en la ronda ${rondaActual(guardada)} de ${guardada.rondas}.</p>
        <button type="button" class="boton-claro" data-accion="retomar">Seguir esa partida</button></div>` : ''}
    </header>
    <form id="ajustes" autocomplete="off">
      ${selector('cuantos', '¿Cuántos equipos juegan?', cuantos, ajustes.cuantos)}
      <div class="nombres">${ajustes.nombres.map((nombre, i) => `
        <label ${i < ajustes.cuantos ? '' : 'hidden'}><span class="solo-lector">Nombre del equipo ${i + 1}</span>
          <input name="nombre" maxlength="18" value="${limpio(nombre)}" placeholder="Equipo ${i + 1}" enterkeyhint="next"></label>`).join('')}
      </div>
      <div class="dos-selectores">
        ${selector('rondas', 'Partida', RONDAS, ajustes.rondas)}
        ${selector('segundos', 'Tiempo para responder', RELOJ, ajustes.segundos)}
      </div>
      <button class="boton-oro">Repartir cartas</button>
    </form>
  </div>`;
}

const marcador = (p) => `
  <header class="marcador">
    <ol aria-label="Marcador">${p.equipos.map((e, i) => {
      const activo = p.fase === 'resuelta' ? p.resultado.equipo === i : equipoQueResponde(p) === i;
      return `<li ${activo ? 'class="activo" aria-current="true"' : ''}><span>${limpio(e.nombre)}</span> <b>${e.puntos}</b></li>`;
    }).join('')}</ol>
    <button type="button" class="salir" data-accion="salir">Salir</button>
  </header>`;

export function mano(p) {
  const aviso = esUltimaRonda(p) ? 'Última ronda: todo vale doble' : `Ronda ${rondaActual(p)} de ${p.rondas}`;
  return `${marcador(p)}
  <section class="mano">
    <h1 tabindex="-1">Te toca, ${limpio(p.equipos[equipoQueResponde(p)].nombre)}</h1>
    <p>${aviso}. Elige una carta.</p>
    <div class="reparto">${p.mano.map((id, i) => {
      const { tema, nivel } = preguntaDe(id);
      const puntos = puntosDeCarta(p, id);
      return `<button type="button" class="carta" style="--i:${i}" data-accion="elegir" data-indice="${i}"
        aria-label="${TEMAS[tema].nombre}, ${NIVELES[nivel].nombre.toLowerCase()}, ${puntos} puntos">
        <span class="giro"><span class="dorso"></span>
          <span class="naipe">${pinta(nivel)}<b class="indice">${puntos}</b>${TEMAS[tema].dibujo}
            <span>${TEMAS[tema].nombre}</span><small>${NIVELES[nivel].nombre}</small><b class="indice reves">${puntos}</b></span>
        </span></button>`;
    }).join('')}</div>
  </section>`;
}

function opcion(p, texto, i) {
  const resuelta = p.fase === 'resuelta';
  const esCorrecta = resuelta && texto === preguntaDe(p.carta.id).correcta;
  const esFallo = i === p.carta.descartada || (resuelta && !esCorrecta && i === p.resultado.elegida);
  const estado = esCorrecta ? 'correcta' : esFallo ? 'fallada' : '';
  const nota = esCorrecta ? ' (correcta)' : esFallo ? ' (incorrecta)' : '';
  const senal = esCorrecta ? ICONOS.bien : esFallo ? ICONOS.mal : LETRAS[i];
  return `<li><button type="button" class="opcion ${estado}" data-accion="responder" data-indice="${i}" ${resuelta || esFallo ? 'disabled' : ''}>
    <span class="letra">${senal}</span><span>${limpio(texto)}<span class="solo-lector">${nota}</span></span></button></li>`;
}

/** Frase principal según el momento de la pregunta. También la leen los lectores de pantalla. */
export function mensaje(p) {
  const nombreDe = (i) => p.equipos[i].nombre;
  if (p.fase === 'pregunta') return `Responde ${nombreDe(equipoQueResponde(p))} por ${puntosEnJuego(p)} puntos`;
  if (p.fase === 'rebote') return `Rebote para ${nombreDe(equipoQueResponde(p))} por ${puntosEnJuego(p)} puntos`;
  const { equipo, puntos } = p.resultado;
  return equipo === null ? 'Nadie suma esta vez' : `¡Bien! ${nombreDe(equipo)} suma ${puntos} puntos`;
}

export function pregunta(p) {
  const q = preguntaDe(p.carta.id);
  const esperando = p.fase !== 'resuelta';
  const esElFinal = p.turno + 1 === p.equipos.length * p.rondas;
  return `${marcador(p)}
  <section class="pregunta" data-fase="${p.fase}">
    <div class="turno"><p>${limpio(mensaje(p))}</p>${p.segundos && esperando ? '<p class="reloj" role="timer" aria-live="off"></p>' : ''}</div>
    <article class="naipe grande">${pinta(q.nivel)}
      <div class="tema">${TEMAS[q.tema].dibujo}<p>${TEMAS[q.tema].nombre}<br><small>${NIVELES[q.nivel].nombre}</small></p></div>
      <h1 tabindex="-1">${limpio(q.texto)}</h1>
      <ol class="opciones">${p.carta.opciones.map((texto, i) => opcion(p, texto, i)).join('')}</ol>
      ${esperando ? '' : `<div class="dato"><p>${limpio(q.dato)}</p>
        <button type="button" class="boton-oro" data-accion="siguiente">${esElFinal ? 'Ver quién gana' : 'Siguiente turno'}</button></div>`}
    </article>
  </section>`;
}

const unir = (nombres) => new Intl.ListFormat('es', { type: 'conjunction' }).format(nombres);

export function final(p) {
  const tabla = clasificacion(p);
  const ganadores = tabla.filter((e) => e.puesto === 1).map((e) => e.nombre);
  const titulo = ganadores.length > 1 ? `Empate entre ${unir(ganadores)}` : `¡Gana ${ganadores[0]}!`;
  return `
  <section class="final">
    ${abanico()}
    <h1 tabindex="-1">${limpio(titulo)}</h1>
    <ol class="tabla">${tabla.map((e) => `
      <li ${e.puesto === 1 ? 'class="primero"' : ''}><span class="puesto">${e.puesto}.º</span><span class="quien">${limpio(e.nombre)}
        <small>${e.aciertos} ${e.aciertos === 1 ? 'acierto' : 'aciertos'}</small></span><b>${e.puntos}</b></li>`).join('')}</ol>
    <div class="acciones">
      <button type="button" class="boton-oro" data-accion="revancha">Jugar la revancha</button>
      <button type="button" class="boton-claro" data-accion="portada">Cambiar equipos</button>
    </div>
  </section>`;
}

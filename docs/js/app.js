import { crearPartida, elegirCarta, responder, siguienteTurno } from './partida.js';
import { PREGUNTAS } from './preguntas/index.js';
import { guardar, leer, partidaGuardada } from './memoria.js';
import * as vistas from './vistas.js';

const AJUSTES_INICIALES = { cuantos: 2, nombres: Array(6).fill(''), rondas: 6, segundos: 0 };
const MAX_VISTAS = Math.floor(PREGUNTAS.length * 0.7); // Al pasar de aquí se olvidan las más antiguas y pueden volver a salir.
const SEGUNDOS_DE_AVISO = 10;
const PAUSA_ANTITOQUE = 400; // ms. Evita que un doble toque conteste por el equipo del rebote.
const PANTALLAS = {
  mano: vistas.mano, pregunta: vistas.pregunta, rebote: vistas.pregunta, resuelta: vistas.pregunta, final: vistas.final,
};

const app = document.querySelector('#app');
const avisos = document.querySelector('#avisos');
const dialogoSalir = document.querySelector('#salir');

let partida = null;
let ajustes = { ...AJUSTES_INICIALES, ...leer().ajustes };
let reloj = null;
let limite = 0;
let ultimoCambio = 0;

function pararReloj() {
  clearInterval(reloj);
  reloj = null;
}

function arrancarReloj(duracion = partida.segundos * 1000) {
  const caja = app.querySelector('.reloj');
  if (!caja) return;
  limite = Date.now() + duracion;
  const tic = () => {
    const quedan = Math.max(0, Math.ceil((limite - Date.now()) / 1000));
    caja.textContent = quedan;
    caja.classList.toggle('urgente', quedan <= SEGUNDOS_DE_AVISO);
    if (quedan === 0) avanzar(responder(partida, null));
  };
  reloj = setInterval(tic, 250);
  tic();
}

function enfocarTitulo() {
  app.querySelector('h1')?.focus({ preventScroll: true });
}

function pintarPortada() {
  pararReloj();
  app.innerHTML = vistas.portada(ajustes, partidaGuardada(leer()));
  window.scrollTo(0, 0);
}

function pintarPartida() {
  pararReloj();
  app.innerHTML = PANTALLAS[partida.fase](partida);
  if (partida.fase === 'mano' || partida.fase === 'final') {
    window.scrollTo(0, 0);
    enfocarTitulo();
    return;
  }
  avisos.textContent = vistas.mensaje(partida);
  if (partida.fase === 'resuelta') {
    const siguiente = app.querySelector('[data-accion="siguiente"]');
    siguiente.focus({ preventScroll: true });
    siguiente.scrollIntoView({ block: 'nearest' });
    return;
  }
  enfocarTitulo();
  arrancarReloj();
}

function avanzar(nueva) {
  if (nueva === partida) return;
  partida = nueva;
  ultimoCambio = performance.now();
  const { vistas: previas, usadas } = partida;
  guardar({
    partida: partida.fase === 'final' ? null : partida,
    vistas: [...previas, ...usadas].slice(-MAX_VISTAS),
  });
  pintarPartida();
}

function empezar() {
  const nombres = ajustes.nombres.slice(0, ajustes.cuantos).map((n, i) => n.trim() || `Equipo ${i + 1}`);
  const { rondas, segundos } = ajustes;
  const yaVistas = leer().vistas;
  avanzar(crearPartida({ nombres, rondas, segundos }, Math.random, Array.isArray(yaVistas) ? yaVistas : []));
}

/** La carta elegida crece hasta convertirse en la pregunta. */
function elegir(boton) {
  const nueva = elegirCarta(partida, Number(boton.dataset.indice));
  const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || sinMovimiento) {
    avanzar(nueva);
    return;
  }
  boton.style.viewTransitionName = 'carta';
  document.startViewTransition(() => {
    avanzar(nueva);
    window.scrollTo(0, 0);
  });
}

/** Pide confirmación con el reloj parado. */
function confirmarSalida() {
  const restante = limite - Date.now();
  const habiaReloj = reloj !== null;
  pararReloj();
  dialogoSalir.returnValue = '';
  dialogoSalir.addEventListener('close', () => {
    if (dialogoSalir.returnValue !== 'dejar') {
      if (habiaReloj) arrancarReloj(restante);
    } else if (partida) dejarPartida();
    else empezar();
  }, { once: true });
  dialogoSalir.showModal();
}

function dejarPartida() {
  partida = null;
  guardar({ partida: null });
  pintarPortada();
  enfocarTitulo();
}

const ACCIONES = {
  elegir,
  responder: (boton) => {
    if (performance.now() - ultimoCambio < PAUSA_ANTITOQUE) return;
    avanzar(responder(partida, Number(boton.dataset.indice)));
  },
  siguiente: () => avanzar(siguienteTurno(partida)),
  revancha: empezar,
  portada: dejarPartida,
  salir: confirmarSalida,
  retomar: () => {
    partida = partidaGuardada(leer());
    if (partida) pintarPartida();
    else pintarPortada();
  },
};

app.addEventListener('click', (evento) => {
  const boton = evento.target.closest('[data-accion]');
  if (boton) ACCIONES[boton.dataset.accion](boton);
});

app.addEventListener('input', (evento) => {
  const formulario = evento.target.closest('#ajustes');
  if (!formulario) return;
  const datos = new FormData(formulario);
  ajustes = {
    cuantos: Number(datos.get('cuantos')),
    nombres: datos.getAll('nombre'),
    rondas: Number(datos.get('rondas')),
    segundos: Number(datos.get('segundos')),
  };
  guardar({ ajustes });
  formulario.querySelectorAll('.nombres label').forEach((etiqueta, i) => {
    etiqueta.hidden = i >= ajustes.cuantos;
  });
});

app.addEventListener('submit', (evento) => {
  evento.preventDefault();
  if (partidaGuardada(leer())) confirmarSalida();
  else empezar();
});

// Intro en un nombre pasa al siguiente; no reparte las cartas.
app.addEventListener('keydown', (evento) => {
  if (evento.key !== 'Enter' || evento.target.name !== 'nombre') return;
  evento.preventDefault();
  const campos = [...app.querySelectorAll('.nombres label:not([hidden]) input')];
  const siguiente = campos[campos.indexOf(evento.target) + 1];
  if (siguiente) siguiente.focus();
  else evento.target.blur();
});

// Atajos: 1, 2, 3 para las cartas y 1-4 o A-D para las respuestas.
document.addEventListener('keydown', (evento) => {
  if (evento.repeat) {
    if (partida && evento.key === 'Enter') evento.preventDefault();
    return;
  }
  if (!partida || dialogoSalir.open || evento.ctrlKey || evento.metaKey || evento.altKey) return;
  const numero = '1234'.indexOf(evento.key);
  const posicion = numero >= 0 ? numero : 'abcd'.indexOf(evento.key.toLowerCase());
  if (posicion < 0) return;
  app.querySelector(`[data-indice="${posicion}"]:not(:disabled)`)?.click();
});

pintarPortada();

// Dibujos propios, con el trazo negro y los cuatro colores planos de un naipe.
const marco = (interior) =>
  `<svg class="dibujo" viewBox="0 0 120 120" aria-hidden="true" focusable="false"><g stroke="var(--tinta)" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round" fill="none">${interior}</g></svg>`;

const AMARILLO = 'fill="var(--oro)"';
const ROJO = 'fill="var(--rojo)"';
const VERDE = 'fill="var(--verde)"';
const AZUL = 'fill="var(--azul)"';
const BLANCO = 'fill="#fff"';

const drago = marco(`
  <path ${AMARILLO} d="M50 110c4-14 4-24 2-34L34 56l7-5 14 15 1-20h8l1 20 14-15 7 5-18 20c-2 10-2 20 2 34z"/>
  <path d="M58 80c1 9 1 18-1 26M64 78c0 6 0 12 1 18"/>
  <path ${VERDE} d="M10 56c-2-12 6-19 12-21 1-12 12-18 20-16 6-9 30-9 36 0 8-2 19 4 20 16 6 2 14 9 12 21-6-5-10-5-14 1-4-7-9-7-13 0-4-7-10-7-13 0-3-7-17-7-20 0-3-7-9-7-13 0-4-7-9-7-13 0-4-6-8-6-14-1z"/>
  <path d="M30 42c2-5 5-8 9-9M52 33c3-4 13-4 16 0M81 33c4 1 7 4 9 9M44 46l4-5M72 41l4 5"/>
  <circle ${ROJO} cx="36" cy="27" r="4"/><circle ${ROJO} cx="60" cy="22" r="4"/><circle ${ROJO} cx="84" cy="27" r="4"/>
  <path d="M28 110h64"/>`);

const castillo = marco(`
  <path ${AMARILLO} d="M14 108V54h10v8h9v-8h8V28h9v8h6v-8h8v8h6v-8h9v26h8v8h9v-8h10v54z"/>
  <path d="M41 62v46M79 62v46M14 74h27M79 74h27M41 46h38"/>
  <path ${ROJO} d="M49 108V92c0-15 22-15 22 0v16z"/>
  <path d="M60 81v27"/>
  <path ${AZUL} d="M55 68v-9c0-7 10-7 10 0v9zM24 94v-7c0-6 8-6 8 0v7zM88 94v-7c0-6 8-6 8 0v7z"/>
  <path d="M60 28V9"/><path ${ROJO} d="M60 9l20 5-20 6z"/>`);

const balon = marco(`
  <circle ${BLANCO} cx="60" cy="60" r="47"/>
  <path fill="var(--tinta)" d="M60 42l17 12-6 20H49l-6-20z"/>
  <path d="M60 42V26M77 54l16-5M71 74l10 14M49 74L39 88M43 54l-16-5"/>
  <path ${ROJO} d="M44 16l16 10 16-10c-9-4-23-4-32 0z"/>
  <path ${VERDE} d="M93 49l13 2c2 11 0 21-5 29l-13-3z"/>
  <path ${AZUL} d="M81 88l-5 16c-10 4-22 4-32 0l-5-16z"/>
  <path ${AMARILLO} d="M27 49l-13 2c-2 11 0 21 5 29l13-3z"/>`);

const timple = marco(`
  <g transform="rotate(38 60 60)">
    <path ${AMARILLO} d="M60 54c12 0 13 8 12 15-1 6 7 9 7 20 0 15-9 23-19 23s-19-8-19-23c0-11 8-14 7-20-1-7 0-15 12-15z"/>
    <path ${ROJO} d="M55 66V16h10v50z"/>
    <path ${AZUL} d="M52 16l2-16h12l2 16z"/>
    <path d="M55 28h10M55 38h10M55 48h10M49 4h-4M49 11h-4M71 4h4M71 11h4"/>
    <circle fill="var(--tinta)" cx="60" cy="79" r="6.500"/>
    <path stroke-width="1.500" d="M58 16v82M62 16v82"/>
    <path d="M51 99h18"/>
  </g>`);

const observatorio = marco(`
  <path ${BLANCO} d="M20 76c0-54 80-54 80 0z"/>
  <path ${AZUL} d="M52 76V38c4-3 20-3 24 2v36z"/>
  <path ${ROJO} d="M59 64l16-36 11 5-16 36z"/>
  <path d="M71 36l11 5M30 76c0-14 6-24 14-30"/>
  <path ${VERDE} d="M14 76h92v11H14z"/>
  <path ${BLANCO} d="M22 87h76v22H22z"/>
  <path ${ROJO} d="M52 109V95h16v14z"/>
  <path d="M8 109h104M34 95v6M86 95v6"/>
  <path ${AMARILLO} d="M22 10l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM104 20l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>`);

const platanos = marco(`
  <path ${AMARILLO} d="M50 27c-34 8-50 42-34 68 3 5 10 4 10-2-2-24 10-43 33-55z"/>
  <path ${AMARILLO} d="M56 27C34 50 30 82 48 106c4 5 11 2 10-4-5-22 1-44 13-64z"/>
  <path ${AMARILLO} d="M62 27c-2 28 6 55 29 69 6 3 11-2 8-7-16-16-22-34-22-58z"/>
  <path ${AMARILLO} d="M67 27c8 18 20 32 38 38 6 2 9-4 6-8C96 48 86 38 80 24z"/>
  <path ${VERDE} d="M46 30c0-8 6-11 8-22h12c1 9 9 10 16 15-6 10-26 15-36 7z"/>
  <path d="M24 78c2-12 7-21 14-27M46 84c-1-12 1-22 5-31M72 58c3 9 7 16 12 22"/>
  <path ${ROJO} d="M17 97l8 1-5 5zM50 108l7-2-2 6zM93 97l6-4 1 7z"/>`);

const mando = marco(`
  <path d="M60 36c0-14 16-8 16-20 0-6-5-9-10-9"/>
  <path ${ROJO} d="M30 36h60c16 0 22 22 25 46 2 17-15 23-24 10l-9-13H38l-9 13c-9 13-26 7-24-10 3-24 9-46 25-46z"/>
  <path ${BLANCO} d="M30 46h9v8h8v9h-8v8h-9v-8h-8v-9h8z"/>
  <circle ${AMARILLO} cx="86" cy="48" r="5"/><circle ${VERDE} cx="96" cy="58" r="5"/>
  <circle ${AZUL} cx="76" cy="58" r="5"/><circle ${BLANCO} cx="86" cy="68" r="5"/>
  <path d="M55 52h10"/>`);

const icono = (trazo) =>
  `<svg class="icono" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="${trazo}"/></svg>`;

export const ICONOS = { bien: icono('M4 13l5 5L20 6'), mal: icono('M6 6l12 12M18 6L6 18') };

export const TEMAS = {
  canarias: { nombre: 'Canarias', dibujo: drago },
  espana: { nombre: 'España', dibujo: castillo },
  futbol: { nombre: 'Fútbol y deporte', dibujo: balon },
  espectaculo: { nombre: 'Cine, tele y música', dibujo: timple },
  ciencia: { nombre: 'Ciencia y naturaleza', dibujo: observatorio },
  costumbres: { nombre: 'Comida y costumbres', dibujo: platanos },
  videojuegos: { nombre: 'Videojuegos y anime', dibujo: mando },
};

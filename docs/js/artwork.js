// Original artwork: black outlines and the four flat colours of a Spanish playing card.
const frame = (content) =>
  `<svg class="artwork" viewBox="0 0 120 120" aria-hidden="true" focusable="false"><g stroke="var(--ink)" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round" fill="none">${content}</g></svg>`;

const YELLOW = 'fill="var(--gold)"';
const RED = 'fill="var(--red)"';
const GREEN = 'fill="var(--green)"';
const BLUE = 'fill="var(--blue)"';
const WHITE = 'fill="#fff"';

const dragonTree = frame(`
  <path ${YELLOW} d="M50 110c4-14 4-24 2-34L34 56l7-5 14 15 1-20h8l1 20 14-15 7 5-18 20c-2 10-2 20 2 34z"/>
  <path d="M58 80c1 9 1 18-1 26M64 78c0 6 0 12 1 18"/>
  <path ${GREEN} d="M10 56c-2-12 6-19 12-21 1-12 12-18 20-16 6-9 30-9 36 0 8-2 19 4 20 16 6 2 14 9 12 21-6-5-10-5-14 1-4-7-9-7-13 0-4-7-10-7-13 0-3-7-17-7-20 0-3-7-9-7-13 0-4-7-9-7-13 0-4-6-8-6-14-1z"/>
  <path d="M30 42c2-5 5-8 9-9M52 33c3-4 13-4 16 0M81 33c4 1 7 4 9 9M44 46l4-5M72 41l4 5"/>
  <circle ${RED} cx="36" cy="27" r="4"/><circle ${RED} cx="60" cy="22" r="4"/><circle ${RED} cx="84" cy="27" r="4"/>
  <path d="M28 110h64"/>`);

const castle = frame(`
  <path ${YELLOW} d="M14 108V54h10v8h9v-8h8V28h9v8h6v-8h8v8h6v-8h9v26h8v8h9v-8h10v54z"/>
  <path d="M41 62v46M79 62v46M14 74h27M79 74h27M41 46h38"/>
  <path ${RED} d="M49 108V92c0-15 22-15 22 0v16z"/>
  <path d="M60 81v27"/>
  <path ${BLUE} d="M55 68v-9c0-7 10-7 10 0v9zM24 94v-7c0-6 8-6 8 0v7zM88 94v-7c0-6 8-6 8 0v7z"/>
  <path d="M60 28V9"/><path ${RED} d="M60 9l20 5-20 6z"/>`);

const ball = frame(`
  <circle ${WHITE} cx="60" cy="60" r="47"/>
  <path fill="var(--ink)" d="M60 42l17 12-6 20H49l-6-20z"/>
  <path d="M60 42V26M77 54l16-5M71 74l10 14M49 74L39 88M43 54l-16-5"/>
  <path ${RED} d="M44 16l16 10 16-10c-9-4-23-4-32 0z"/>
  <path ${GREEN} d="M93 49l13 2c2 11 0 21-5 29l-13-3z"/>
  <path ${BLUE} d="M81 88l-5 16c-10 4-22 4-32 0l-5-16z"/>
  <path ${YELLOW} d="M27 49l-13 2c-2 11 0 21 5 29l13-3z"/>`);

const timple = frame(`
  <g transform="rotate(38 60 60)">
    <path ${YELLOW} d="M60 54c12 0 13 8 12 15-1 6 7 9 7 20 0 15-9 23-19 23s-19-8-19-23c0-11 8-14 7-20-1-7 0-15 12-15z"/>
    <path ${RED} d="M55 66V16h10v50z"/>
    <path ${BLUE} d="M52 16l2-16h12l2 16z"/>
    <path d="M55 28h10M55 38h10M55 48h10M49 4h-4M49 11h-4M71 4h4M71 11h4"/>
    <circle fill="var(--ink)" cx="60" cy="79" r="6.500"/>
    <path stroke-width="1.500" d="M58 16v82M62 16v82"/>
    <path d="M51 99h18"/>
  </g>`);

const clapperboard = frame(`
  <path ${WHITE} d="M14 52h92v56H14z"/>
  <path ${YELLOW} d="M14 36h92v16H14z"/>
  <path fill="var(--ink)" d="M26 36h14l-10 16H16zM54 36h14L58 52H44zM82 36h14L86 52H72z"/>
  <path ${RED} d="M12 30L99 7l4 15-87 23z"/>
  <path ${WHITE} d="M28 26l15-4 11 12-15 4zM57 18l15-4 11 12-15 4z"/>
  <path d="M14 70h92M44 52v18M76 52v18"/>
  <path ${BLUE} d="M50 78l22 11-22 11z"/>
  <path ${GREEN} d="M24 80h14v18H24z"/>`);

const globe = frame(`
  <circle ${BLUE} cx="56" cy="52" r="36"/>
  <path ${GREEN} d="M30 28c8-8 20-11 28-10l4 9-9 7 2 9-12 5-5 10-15-6c-1-9 1-17 7-24zM66 46l14-5 11 8c1 12-4 22-12 29l-9-4-2-11-7-6z"/>
  <path d="M84 12c26 20 24 62-6 80-16 9-34 8-47 0"/>
  <path ${RED} d="M88 6l5 8-9 5-4-8zM24 88l9 2-3 9-8-4z"/>
  <path d="M58 97v11"/><path ${YELLOW} d="M36 114c0-9 44-9 44 0z"/>`);

const temple = frame(`
  <path ${RED} d="M60 12l50 28H10z"/>
  <circle ${YELLOW} cx="60" cy="30" r="5"/>
  <path ${YELLOW} d="M14 40h92v10H14z"/>
  <path ${WHITE} d="M22 50h14v44H22zM53 50h14v44H53zM84 50h14v44H84z"/>
  <path d="M29 56v32M60 56v32M91 56v32"/>
  <path ${BLUE} d="M16 94h88v9H16z"/><path ${GREEN} d="M8 103h104v9H8z"/>`);

const observatory = frame(`
  <path ${WHITE} d="M20 76c0-54 80-54 80 0z"/>
  <path ${BLUE} d="M52 76V38c4-3 20-3 24 2v36z"/>
  <path ${RED} d="M59 64l16-36 11 5-16 36z"/>
  <path d="M71 36l11 5M30 76c0-14 6-24 14-30"/>
  <path ${GREEN} d="M14 76h92v11H14z"/>
  <path ${WHITE} d="M22 87h76v22H22z"/>
  <path ${RED} d="M52 109V95h16v14z"/>
  <path d="M8 109h104M34 95v6M86 95v6"/>
  <path ${YELLOW} d="M22 10l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM104 20l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>`);

const fish = frame(`
  <path ${GREEN} d="M18 108c-8-12 6-18-1-32 12 9 4 19 11 32zM96 108c-5-10 6-15 1-27 11 8 4 17 9 27z"/>
  <path ${RED} d="M46 30c8-16 26-18 38-11-5 5-7 10-6 17zM52 76c0 12 8 18 20 18-3-6-2-13 2-19z"/>
  <path ${RED} d="M82 52c8-4 15-13 25-17-4 12-4 26 0 38-10-4-17-13-25-17z"/>
  <path ${YELLOW} d="M10 54c14-34 58-34 78 0-20 34-64 34-78 0z"/>
  <path ${WHITE} d="M38 31c9 14 9 32 0 46l11 2c9-15 9-35 0-50z"/>
  <path ${BLUE} d="M64 32c7 13 7 31 0 44l9-6c5-10 5-22 0-32z"/>
  <circle ${WHITE} cx="25" cy="48" r="5.500"/><circle fill="var(--ink)" stroke="none" cx="25" cy="48" r="2.500"/>
  <path d="M13 60c5 2 9 1 12-2"/>
  <circle ${BLUE} cx="14" cy="26" r="5"/><circle ${WHITE} cx="26" cy="14" r="4"/>
  <path d="M8 108h104"/>`);

const parrot = frame(`
  <path ${YELLOW} d="M8 88h104v9H8z"/>
  <path ${BLUE} d="M50 80l-10 32h11l6-10 5 10h9l-5-32z"/>
  <path ${RED} d="M36 46c0-24 13-36 28-36 16 0 26 12 26 30 0 28-10 46-28 48-18-2-26-18-26-42z"/>
  <path ${GREEN} d="M37 46c12-2 24 8 24 22 0 9-3 15-8 18-12-6-17-20-16-40z"/>
  <path d="M42 58c7 1 12 5 14 11M43 69c5 1 8 4 10 8"/>
  <path ${WHITE} d="M70 20c10-2 18 4 19 16-8 5-20 2-23-6 0-4 1-8 4-10z"/>
  <path ${YELLOW} d="M87 24c13 0 18 10 11 24-4-6-9-9-13-10 4-4 4-9 2-14z"/>
  <circle fill="var(--ink)" stroke="none" cx="77" cy="29" r="3.500"/>
  <path d="M58 88v8M68 88v8"/>`);

const openBook = frame(`
  <path ${RED} d="M6 50l54 8 54-8v54l-54 8-54-8z"/>
  <path ${WHITE} d="M60 54c-12-10-28-13-46-11v52c18-2 34 1 46 11z"/>
  <path ${WHITE} d="M60 54c12-10 28-13 46-11v52c-18-2-34 1-46 11z"/>
  <path d="M23 56c10 0 19 2 28 7M23 68c10 0 19 2 28 7M23 80c10 0 19 2 28 7M97 56c-10 0-19 2-28 7M97 68c-10 0-19 2-28 7"/>
  <path ${YELLOW} d="M34 6h52c6 0 9 3 9 8v13c0 5-3 8-9 8H66l-9 11-2-11H34c-6 0-9-3-9-8V14c0-5 3-8 9-8z"/>
  <path d="M38 16h44M38 26h28"/>
  <path ${GREEN} d="M84 78h10v23l-5-5-5 5z"/>`);

const bananas = frame(`
  <path ${YELLOW} d="M50 27c-34 8-50 42-34 68 3 5 10 4 10-2-2-24 10-43 33-55z"/>
  <path ${YELLOW} d="M56 27C34 50 30 82 48 106c4 5 11 2 10-4-5-22 1-44 13-64z"/>
  <path ${YELLOW} d="M62 27c-2 28 6 55 29 69 6 3 11-2 8-7-16-16-22-34-22-58z"/>
  <path ${YELLOW} d="M67 27c8 18 20 32 38 38 6 2 9-4 6-8C96 48 86 38 80 24z"/>
  <path ${GREEN} d="M46 30c0-8 6-11 8-22h12c1 9 9 10 16 15-6 10-26 15-36 7z"/>
  <path d="M24 78c2-12 7-21 14-27M46 84c-1-12 1-22 5-31M72 58c3 9 7 16 12 22"/>
  <path ${RED} d="M17 97l8 1-5 5zM50 108l7-2-2 6zM93 97l6-4 1 7z"/>`);

const gamepad = frame(`
  <path d="M60 36c0-14 16-8 16-20 0-6-5-9-10-9"/>
  <path ${RED} d="M30 36h60c16 0 22 22 25 46 2 17-15 23-24 10l-9-13H38l-9 13c-9 13-26 7-24-10 3-24 9-46 25-46z"/>
  <path ${WHITE} d="M30 46h9v8h8v9h-8v8h-9v-8h-8v-9h8z"/>
  <circle ${YELLOW} cx="86" cy="48" r="5"/><circle ${GREEN} cx="96" cy="58" r="5"/>
  <circle ${BLUE} cx="76" cy="58" r="5"/><circle ${WHITE} cx="86" cy="68" r="5"/>
  <path d="M55 52h10"/>`);

const flag = frame(`
  <path ${YELLOW} d="M30 22c14-9 26-9 38 0s24 9 38 0v20c-14 9-26 9-38 0s-24-9-38 0z"/>
  <path ${RED} d="M30 42c14-9 26-9 38 0s24 9 38 0v20c-14 9-26 9-38 0s-24-9-38 0z"/>
  <path ${GREEN} d="M30 62c14-9 26-9 38 0s24 9 38 0v20c-14 9-26 9-38 0s-24-9-38 0z"/>
  <path ${WHITE} d="M20 16h10v94H20z"/>
  <circle ${BLUE} cx="25" cy="11" r="7"/>
  <path d="M10 110h30"/>`);

const icon = (path) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;

export const ICONS = {
  right: icon('M4 13l5 5L20 6'),
  wrong: icon('M6 6l12 12M18 6L6 18'),
  play: icon('M8 5l11 7-11 7z'),
  stop: icon('M7 7h10v10H7z'),
};

export const TOPICS = {
  canaries: { name: 'Canarias', artwork: dragonTree },
  spain: { name: 'España', artwork: castle },
  'general-culture': { name: 'Cultura general', artwork: globe },
  history: { name: 'Historia', artwork: temple },
  sports: { name: 'Fútbol y deporte', artwork: ball },
  cinema: { name: 'Cine y series', artwork: clapperboard },
  music: { name: 'Música', artwork: timple },
  science: { name: 'Ciencia y naturaleza', artwork: observatory },
  'marine-life': { name: 'Fauna marina', artwork: fish },
  'land-animals': { name: 'Animales de tierra y aire', artwork: parrot },
  sayings: { name: 'Refranes y palabras', artwork: openBook },
  customs: { name: 'Comida y costumbres', artwork: bananas },
  videogames: { name: 'Videojuegos y anime', artwork: gamepad },
  flags: { name: 'Banderas', artwork: flag },
};

// Each function returns the HTML of one screen. Names always go through `escapeHtml`.
import { ICONS, TOPICS } from './artwork.js';
import {
  LEVELS, MAX_TEAMS, MIN_TEAMS, answeringTeam, cardPoints, currentRound,
  getQuestion, isLastRound, pointsAtStake, standings,
} from './game.js';

const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (c) => ENTITIES[c]);

const LETTERS = ['A', 'B', 'C', 'D'];
const ROUND_CHOICES = [[4, 'Corta', '4 rondas'], [6, 'Normal', '6 rondas'], [10, 'Larga', '10 rondas']];
const TIMER_CHOICES = [[0, 'Sin reloj', ''], [60, '60 s', ''], [30, '30 s', '']];

// The description must not give the answer away.
const IMAGE_ALT = { flags: 'Bandera que hay que reconocer' };
const DEFAULT_IMAGE_ALT = 'Foto de la pregunta';
export const imageUrl = (image) => `images/${image}`;
const picture = ({ topic, image }) =>
  image ? `<div class="picture"><img src="${imageUrl(image)}" alt="${IMAGE_ALT[topic] ?? DEFAULT_IMAGE_ALT}"></div>` : '';

const PLAY_LABELS = { play: 'Escuchar', stop: 'Parar' };
export const audioUrl = (audio) => `audio/${audio}`;
export const playerContent = (action) => `${ICONS[action]}<span>${PLAY_LABELS[action]}</span>`;
const player = ({ audio }) =>
  audio ? `<div class="player"><button type="button" data-action="play">${playerContent('play')}</button>
        <span class="player-track" aria-hidden="true"><i></i></span></div>` : '';

const notches = (level) => {
  const cuts = '<i></i>'.repeat(LEVELS[level].notches);
  return `<span class="notches at-top" aria-hidden="true">${cuts}</span><span class="notches at-bottom" aria-hidden="true">${cuts}</span>`;
};

const picker = (name, title, options, selected) => `
  <fieldset class="picker">
    <legend>${title}</legend>
    <div class="picker-options">${options.map(([value, text, detail]) => `
      <label><input type="radio" name="${name}" value="${value}" ${value === selected ? 'checked' : ''}>
        <span>${text}${detail ? `<small>${detail}</small>` : ''}</span></label>`).join('')}
    </div>
  </fieldset>`;

const fan = () => `
  <ul class="fan" style="--center:${(Object.keys(TOPICS).length - 1) / 2}" aria-label="Temas del juego">${Object.values(TOPICS).map(({ name, artwork }, i) => `
    <li class="playing-card" style="--i:${i}">${notches(['easy', 'medium', 'hard'][i % 3])}${artwork}<span>${name}</span></li>`).join('')}
  </ul>`;

export function home(settings, savedGame) {
  const teamCounts = Array.from({ length: MAX_TEAMS - MIN_TEAMS + 1 }, (_, i) => [i + MIN_TEAMS, i + MIN_TEAMS]);
  return `
  <div class="home">
    ${fan()}
    <header>
      <h1 tabindex="-1">Mano a mano</h1>
      <p>El trivial canario para jugar en familia. En cada turno salen tres cartas: cuanto más difícil la que elijas, más puntos te llevas.</p>
      ${savedGame ? `<div class="resume"><p>Hay una partida a medias, en la ronda ${currentRound(savedGame)} de ${savedGame.rounds}.</p>
        <button type="button" class="button-light" data-action="resume">Seguir esa partida</button></div>` : ''}
    </header>
    <form id="settings" autocomplete="off">
      ${picker('teamCount', '¿Cuántos equipos juegan?', teamCounts, settings.teamCount)}
      <div class="team-names">${settings.names.map((name, i) => `
        <label ${i < settings.teamCount ? '' : 'hidden'}><span class="sr-only">Nombre del equipo ${i + 1}</span>
          <input name="teamName" maxlength="18" value="${escapeHtml(name)}" placeholder="Equipo ${i + 1}" enterkeyhint="next"></label>`).join('')}
      </div>
      <div class="picker-pair">
        ${picker('rounds', 'Partida', ROUND_CHOICES, settings.rounds)}
        ${picker('seconds', 'Tiempo para responder', TIMER_CHOICES, settings.seconds)}
      </div>
      <button class="button-gold">Repartir cartas</button>
    </form>
    <p class="credits-link"><a href="credits.html">Créditos de imágenes y grabaciones</a></p>
  </div>`;
}

const scoreboard = (game) => `
  <header class="scoreboard">
    <ol aria-label="Marcador">${game.teams.map((team, i) => {
      const isActive = game.phase === 'resolved' ? game.result.team === i : answeringTeam(game) === i;
      return `<li ${isActive ? 'class="active" aria-current="true"' : ''}><span>${escapeHtml(team.name)}</span> <b>${team.points}</b></li>`;
    }).join('')}</ol>
    <button type="button" class="leave" data-action="leave">Salir</button>
  </header>`;

export function hand(game) {
  const notice = isLastRound(game) ? 'Última ronda: todo vale doble' : `Ronda ${currentRound(game)} de ${game.rounds}`;
  return `${scoreboard(game)}
  <section class="hand">
    <h1 tabindex="-1">Te toca, ${escapeHtml(game.teams[answeringTeam(game)].name)}</h1>
    <p>${notice}. Elige una carta.</p>
    <div class="deal">${game.hand.map((id, i) => {
      const { topic, level } = getQuestion(id);
      const points = cardPoints(game, id);
      return `<button type="button" class="card" style="--i:${i}" data-action="choose" data-index="${i}"
        aria-label="${TOPICS[topic].name}, ${LEVELS[level].name.toLowerCase()}, ${points} puntos">
        <span class="flip"><span class="card-back"></span>
          <span class="playing-card">${notches(level)}<b class="corner">${points}</b>${TOPICS[topic].artwork}
            <span>${TOPICS[topic].name}</span><small>${LEVELS[level].name}</small><b class="corner flipped">${points}</b></span>
        </span></button>`;
    }).join('')}</div>
  </section>`;
}

function option(game, text, i) {
  const isResolved = game.phase === 'resolved';
  const isCorrect = isResolved && text === getQuestion(game.card.id).correct;
  const isWrong = i === game.card.discarded || (isResolved && !isCorrect && i === game.result.chosen);
  const state = isCorrect ? 'correct' : isWrong ? 'wrong' : '';
  const note = isCorrect ? ' (correcta)' : isWrong ? ' (incorrecta)' : '';
  const mark = isCorrect ? ICONS.right : isWrong ? ICONS.wrong : LETTERS[i];
  return `<li><button type="button" class="option ${state}" data-action="answer" data-index="${i}" ${isResolved || isWrong ? 'disabled' : ''}>
    <span class="letter">${mark}</span><span>${escapeHtml(text)}<span class="sr-only">${note}</span></span></button></li>`;
}

/** Main line for the current moment of the question. Screen readers announce it too. */
export function message(game) {
  const nameOf = (i) => game.teams[i].name;
  if (game.phase === 'question') return `Responde ${nameOf(answeringTeam(game))} por ${pointsAtStake(game)} puntos`;
  if (game.phase === 'steal') return `Rebote para ${nameOf(answeringTeam(game))} por ${pointsAtStake(game)} puntos`;
  const { team, points } = game.result;
  return team === null ? 'Nadie suma esta vez' : `¡Bien! ${nameOf(team)} suma ${points} puntos`;
}

export function question(game) {
  const q = getQuestion(game.card.id);
  const isWaiting = game.phase !== 'resolved';
  const isLastTurn = game.turn + 1 === game.teams.length * game.rounds;
  return `${scoreboard(game)}
  <section class="question" data-phase="${game.phase}">
    <div class="turn"><p>${escapeHtml(message(game))}</p>${game.seconds && isWaiting ? '<p class="timer" role="timer" aria-live="off"></p>' : ''}</div>
    <article class="playing-card large">${notches(q.level)}
      <div class="topic">${TOPICS[q.topic].artwork}<p>${TOPICS[q.topic].name}<br><small>${LEVELS[q.level].name}</small></p></div>
      ${picture(q)}
      <h1 tabindex="-1">${escapeHtml(q.text)}</h1>
      ${player(q)}
      <ol class="options">${game.card.options.map((text, i) => option(game, text, i)).join('')}</ol>
      ${isWaiting ? '' : `<div class="fact"><p>${escapeHtml(q.fact)}</p>
        <button type="button" class="button-gold" data-action="next">${isLastTurn ? 'Ver quién gana' : 'Siguiente turno'}</button></div>`}
    </article>
  </section>`;
}

const joinNames = (names) => new Intl.ListFormat('es', { type: 'conjunction' }).format(names);

export function final(game) {
  const table = standings(game);
  const winners = table.filter((team) => team.rank === 1).map((team) => team.name);
  const title = winners.length > 1 ? `Empate entre ${joinNames(winners)}` : `¡Gana ${winners[0]}!`;
  return `
  <section class="final">
    ${fan()}
    <h1 tabindex="-1">${escapeHtml(title)}</h1>
    <ol class="standings">${table.map((team) => `
      <li ${team.rank === 1 ? 'class="winner"' : ''}><span class="rank">${team.rank}.º</span><span class="team">${escapeHtml(team.name)}
        <small>${team.hits} ${team.hits === 1 ? 'acierto' : 'aciertos'}</small></span><b>${team.points}</b></li>`).join('')}</ol>
    <div class="actions">
      <button type="button" class="button-gold" data-action="rematch">Jugar la revancha</button>
      <button type="button" class="button-light" data-action="home">Cambiar equipos</button>
    </div>
  </section>`;
}

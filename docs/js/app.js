import { answer, chooseCard, createGame, nextTurn } from './game.js';
import { QUESTIONS } from './questions/index.js';
import { getSavedGame, load, save } from './storage.js';
import * as views from './views.js';

const DEFAULT_SETTINGS = { teamCount: 2, names: Array(6).fill(''), rounds: 6, seconds: 0 };
const MAX_SEEN = Math.floor(QUESTIONS.length * 0.7); // Beyond this the oldest are forgotten and may come up again.
const WARNING_SECONDS = 10;
const DOUBLE_TAP_GUARD = 400; // ms. Stops a double tap from answering for the stealing team.
const SCREENS = {
  hand: views.hand, question: views.question, steal: views.question, resolved: views.question, final: views.final,
};

const app = document.querySelector('#app');
const announcer = document.querySelector('#announcer');
const leaveDialog = document.querySelector('#leave-dialog');

let game = null;
let settings = { ...DEFAULT_SETTINGS, ...load().settings };
let timer = null;
let deadline = 0;
let lastChange = 0;

function stopTimer() {
  clearInterval(timer);
  timer = null;
}

function startTimer(duration = game.seconds * 1000) {
  const display = app.querySelector('.timer');
  if (!display) return;
  deadline = Date.now() + duration;
  const tick = () => {
    const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    display.textContent = remaining;
    display.classList.toggle('urgent', remaining <= WARNING_SECONDS);
    if (remaining === 0) advance(answer(game, null));
  };
  timer = setInterval(tick, 250);
  tick();
}

function focusTitle() {
  app.querySelector('h1')?.focus({ preventScroll: true });
}

function renderHome() {
  stopTimer();
  app.innerHTML = views.home(settings, getSavedGame(load()));
  window.scrollTo(0, 0);
}

function renderGame() {
  stopTimer();
  app.innerHTML = SCREENS[game.phase](game);
  if (game.phase === 'hand' || game.phase === 'final') {
    window.scrollTo(0, 0);
    focusTitle();
    return;
  }
  announcer.textContent = views.message(game);
  if (game.phase === 'resolved') {
    const nextButton = app.querySelector('[data-action="next"]');
    nextButton.focus({ preventScroll: true });
    nextButton.scrollIntoView({ block: 'nearest' });
    return;
  }
  focusTitle();
  startTimer();
}

function advance(nextGame) {
  if (nextGame === game) return;
  game = nextGame;
  lastChange = performance.now();
  save({
    game: game.phase === 'final' ? null : game,
    seen: [...game.seen, ...game.used].slice(-MAX_SEEN),
  });
  renderGame();
}

function startGame() {
  const names = settings.names.slice(0, settings.teamCount).map((name, i) => name.trim() || `Equipo ${i + 1}`);
  const { rounds, seconds } = settings;
  const { seen } = load();
  advance(createGame({ names, rounds, seconds }, Math.random, Array.isArray(seen) ? seen : []));
}

/** The chosen card grows until it becomes the question. */
function choose(button) {
  const nextGame = chooseCard(game, Number(button.dataset.index));
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reducedMotion) {
    advance(nextGame);
    return;
  }
  button.style.viewTransitionName = 'card';
  document.startViewTransition(() => {
    advance(nextGame);
    window.scrollTo(0, 0);
  });
}

/** Asks for confirmation with the timer stopped. */
function confirmLeave() {
  const remaining = deadline - Date.now();
  const wasTiming = timer !== null;
  stopTimer();
  leaveDialog.returnValue = '';
  leaveDialog.addEventListener('close', () => {
    if (leaveDialog.returnValue !== 'leave') {
      if (wasTiming) startTimer(remaining);
    } else if (game) leaveGame();
    else startGame();
  }, { once: true });
  leaveDialog.showModal();
}

function leaveGame() {
  game = null;
  save({ game: null });
  renderHome();
  focusTitle();
}

const ACTIONS = {
  choose,
  answer: (button) => {
    if (performance.now() - lastChange < DOUBLE_TAP_GUARD) return;
    advance(answer(game, Number(button.dataset.index)));
  },
  next: () => advance(nextTurn(game)),
  rematch: startGame,
  home: leaveGame,
  leave: confirmLeave,
  resume: () => {
    game = getSavedGame(load());
    if (game) renderGame();
    else renderHome();
  },
};

app.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (button) ACTIONS[button.dataset.action](button);
});

app.addEventListener('input', (event) => {
  const form = event.target.closest('#settings');
  if (!form) return;
  const data = new FormData(form);
  settings = {
    teamCount: Number(data.get('teamCount')),
    names: data.getAll('teamName'),
    rounds: Number(data.get('rounds')),
    seconds: Number(data.get('seconds')),
  };
  save({ settings });
  form.querySelectorAll('.team-names label').forEach((label, i) => {
    label.hidden = i >= settings.teamCount;
  });
});

app.addEventListener('submit', (event) => {
  event.preventDefault();
  if (getSavedGame(load())) confirmLeave();
  else startGame();
});

// Enter in a name field moves to the next one; it does not deal the cards.
app.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || event.target.name !== 'teamName') return;
  event.preventDefault();
  const fields = [...app.querySelectorAll('.team-names label:not([hidden]) input')];
  const nextField = fields[fields.indexOf(event.target) + 1];
  if (nextField) nextField.focus();
  else event.target.blur();
});

// Shortcuts: 1, 2, 3 for the cards and 1-4 or A-D for the answers.
document.addEventListener('keydown', (event) => {
  if (event.repeat) {
    if (game && event.key === 'Enter') event.preventDefault();
    return;
  }
  if (!game || leaveDialog.open || event.ctrlKey || event.metaKey || event.altKey) return;
  const digit = '1234'.indexOf(event.key);
  const position = digit >= 0 ? digit : 'abcd'.indexOf(event.key.toLowerCase());
  if (position < 0) return;
  app.querySelector(`[data-index="${position}"]:not(:disabled)`)?.click();
});

renderHome();

// EMBERWAKE — entry point. One canvas, one loop, four staged shots.
// Live play: WASD helm, SPACE fire, C dump cargo, 1/2/3 pick a card, ENTER to
// move on. Staged shots (?shot=1..4) render the exact canon snapshots so the
// screenshots never disagree with the numbers the game itself plays.

import { startingVoyage, stageState, applyKey, profitOf, finalGold } from './canon.js';
import { paintSail, paintPort, paintBattle } from './voyagepaint.js';
import { paintTally } from './debriefpaint.js';
import { cardIndexAt, SAIL_ON, inside } from './voyage.js';
import { CARDS } from './canon.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const params = new URLSearchParams(location.search);
const stagedShot = Number(params.get('shot')) || 0;
const staged = stagedShot >= 1 && stagedShot <= 4;

let state = staged ? stageState(stagedShot) : startingVoyage();
let shotNo = staged ? stagedShot : 1;

function modeName() {
  return state.mode;
}

function paint() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (state.mode === 'sail') paintSail(ctx, state);
  else if (state.mode === 'port') paintPort(ctx, state);
  else if (state.mode === 'battle') paintBattle(ctx, state);
  else paintTally(ctx, state);
}

function announce() {
  const t = renderGameToText();
  statusEl.textContent = `Emberwake, ${t.mode}: gold ${t.gold}, hull ${t.hull} percent, heel ${t.heel} degrees, speed ${t.speed} knots, wind ${t.wind}.`;
}

function frame() {
  paint();
  if (!window.__shotReady) window.__shotReady = true;
  requestAnimationFrame(frame);
}

function renderGameToText() {
  return JSON.stringify({
    mode: modeName(),
    shot: shotNo,
    gold: state.gold,
    heel: state.heel,
    speed: state.speed,
    wind: `${state.windDir} ${state.windKt}`,
    hull: state.hull,
    cacao: state.cacao,
    powder: state.powder,
    crew: state.crew,
    ballast: state.ballast,
    ports: state.ports,
    kills: state.kills,
    prize: state.prize,
    cargoSold: state.cargoSold,
    profit: profitOf(state),
    finalGold: state.mode === 'tally' ? finalGold() : null,
    picked: state.picked,
    dumped: state.dumped,
    fired: state.fired,
    ranged: state.ranged,
    rudder: state.rudder,
    enemyHull: state.enemyHull,
  });
}

window.render_game_to_text = renderGameToText;

window.advanceTime = (ms) => {
  const steps = Math.max(1, Math.round(ms / (1000 / 60)));
  for (let i = 0; i < steps; i++) paint();
};

function onKey(event) {
  const key = event.key;
  if (staged) {
    if (key === 'Enter') {
      shotNo = (shotNo % 4) + 1;
      state = stageState(shotNo);
      announce();
    }
    return;
  }
  const before = state.mode;
  state = applyKey(state, key);
  if (state.mode === 'port') shotNo = 2;
  else if (state.mode === 'battle') shotNo = 3;
  else if (state.mode === 'tally') shotNo = 4;
  else if (before === 'tally' && state.mode === 'sail') shotNo = 1;
  announce();
}

function onClick(event) {
  if (staged || state.mode !== 'port') return;
  const rect = canvas.getBoundingClientRect();
  const px = ((event.clientX - rect.left) / rect.width) * canvas.width;
  const py = ((event.clientY - rect.top) / rect.height) * canvas.height;
  const idx = cardIndexAt(px, py);
  if (idx >= 0) {
    state.picked = CARDS[idx].id;
    announce();
    return;
  }
  if (inside(SAIL_ON, px, py) && state.picked) {
    state = applyKey(state, 'Enter');
    shotNo = 3;
    announce();
  }
}

window.addEventListener('keydown', onKey);
canvas.addEventListener('click', onClick);

announce();
requestAnimationFrame(frame);

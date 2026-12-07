// main.js — boot, input, and the render tick. Deterministic: no timers affect game state,
// the only inputs are the mouse and the R key, so a given staged scene renders identically.

import { WIDTH, HEIGHT, HUD_Y, LABEL_FADE } from './config.js';
import { newState, refreshObjective } from './state.js';
import { click, useOnGus } from './logic.js';
import { findHotspot } from './rooms.js';
import { drawScene, drawHotspotCursor, roomTitle } from './art.js';
import { drawHUD, drawCursor, labelFor } from './ui.js';
import { stage } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const state = newState();
refreshObjective(state);
window.__marlowe = state;   // debug/inspection handle; the game reads nothing back from it

const params = new URLSearchParams(location.search);
const shotName = params.get('shot');
if (shotName && stage(state, shotName)) {
  state.__paused = true;
  window.__shotReady = true;
}

let mx = WIDTH / 2, my = HEIGHT / 2;

canvas.addEventListener('mousemove', (e) => {
  const r = canvas.getBoundingClientRect();
  mx = (e.clientX - r.left) * (WIDTH / r.width);
  my = (e.clientY - r.top) * (HEIGHT / r.height);
});

canvas.addEventListener('click', (e) => {
  if (state.__paused) return;
  const r = canvas.getBoundingClientRect();
  const x = (e.clientX - r.left) * (WIDTH / r.width);
  const y = (e.clientY - r.top) * (HEIGHT / r.height);
  if (y > HUD_Y) return;                     // the strip is display-only; clicks live in the scene
  const hs = findHotspot(state, x, y);
  if (!hs) return;
  if (hs.actor && useOnGus(state)) return;   // clicking Gus with the coin returns it
  click(state, hs);
});

window.addEventListener('keydown', (e) => {
  if (e.key.toLowerCase() === 'r' && state.flags.won) {
    const fresh = newState(); Object.assign(state, fresh);
    refreshObjective(state);
  }
});

let last = performance.now();
function tick(now) {
  const dt = Math.min((now - last) / 1000, 0.1);
  last = now;

  // transient message clock
  if (state.message) {
    state.message.clock -= dt;
    if (state.message.clock <= 0) state.message = null;
  }
  // hover label fade
  const hs = state.__paused ? state.hover : findHotspot(state, mx, my);
  state.hover = hs;
  const target = hs ? 1 : 0;
  state.labelAlpha += (target - state.labelAlpha) * Math.min(1, dt / LABEL_FADE);

  // paint
  ctx.fillStyle = '#0b0d12';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  drawScene(ctx, state);
  drawHotspotCursor(ctx, state.hover, state.labelAlpha);
  drawHUD(ctx, state);
  roomTitle(ctx, state);
  if (!state.__paused) {
    labelFor(ctx, state.hover, mx, my);
    drawCursor(ctx, mx, my, state.hover);
  } else if (state.hover) {
    // staged screenshots: pin the hover label to the hotspot's own centre
    const hs = state.hover;
    labelFor(ctx, hs, hs.x + hs.w / 2, hs.y + hs.h / 2);
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

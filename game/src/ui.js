// ui.js — everything that is not the painted scene: inventory strip, objective tracker,
// dialogue line, cursor hand, and the win card.

import { COLORS as C, FONT, HUD_Y, DIALOGUE_Y } from './config.js';

export const ITEMS = {
  brasskey:  { name: 'Brass key',   draw: keyIcon },
  coin:      { name: 'Lucky coin',  draw: coinIcon },
  cutter:    { name: 'Glass cutter',draw: cutterIcon },
  flashlight:{ name: 'Flashlight',  draw: lightIcon },
  falcon:    { name: 'Opal Falcon', draw: falconIcon },
};

function keyIcon(ctx, x, y) {
  ctx.strokeStyle = C.brass; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x - 8, y - 4, 9, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 1, y - 4); ctx.lineTo(x + 22, y - 4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 14, y - 4); ctx.lineTo(x + 14, y + 6); ctx.stroke();
}
function coinIcon(ctx, x, y) {
  ctx.fillStyle = C.brass; ctx.beginPath(); ctx.arc(x + 6, y, 13, 0, 7); ctx.fill();
  ctx.fillStyle = '#6b5210'; ctx.font = FONT(13, 700); ctx.fillText('G', x + 1, y + 5);
}
function cutterIcon(ctx, x, y) {
  ctx.fillStyle = '#d7dde3'; ctx.fillRect(x - 10, y - 4, 28, 8);   // bright blade
  ctx.strokeStyle = '#5b636b'; ctx.lineWidth = 2;
  ctx.strokeRect(x - 10, y - 4, 28, 8);
  ctx.fillStyle = C.accent; ctx.fillRect(x - 18, y - 7, 10, 14);   // wheel hub
}
function lightIcon(ctx, x, y) {
  ctx.fillStyle = '#4a4f55'; ctx.fillRect(x - 4, y - 12, 16, 24);
  ctx.fillStyle = '#ffe9a8'; ctx.fillRect(x + 12, y - 8, 8, 16);
}
function falconIcon(ctx, x, y) {
  ctx.fillStyle = '#cfe7e2'; ctx.beginPath();
  ctx.moveTo(x - 6, y + 12); ctx.lineTo(x - 12, y - 10); ctx.lineTo(x, y - 2);
  ctx.lineTo(x + 12, y - 10); ctx.lineTo(x + 6, y + 12); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2aa39a'; ctx.beginPath(); ctx.arc(x, y - 4, 3, 0, 7); ctx.fill();
}

export function drawHUD(ctx, state) {
  // strip background
  ctx.fillStyle = '#0f1116'; ctx.fillRect(0, HUD_Y, 1280, 160);
  ctx.strokeStyle = '#2a2c33'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, HUD_Y); ctx.lineTo(1280, HUD_Y); ctx.stroke();

  // objective tracker top-right of the strip
  ctx.fillStyle = C.dim; ctx.font = FONT(12, 700);
  ctx.fillText('OBJECTIVE', 980, HUD_Y + 14);
  ctx.fillStyle = C.ink; ctx.font = FONT(14);
  wrap(ctx, state.objective, 980, HUD_Y + 34, 285, 18);

  // inventory strip: 5 slots, filled ones named (band 560..620 must hold 48px slots)
  ctx.fillStyle = C.dim; ctx.font = FONT(12, 700);
  ctx.fillText('INVENTORY', 28, HUD_Y + 14);
  for (let i = 0; i < 5; i++) {
    const x = 28 + i * 118, y = HUD_Y + 8;
    ctx.fillStyle = '#171a21'; ctx.fillRect(x, y, 106, 48);
    ctx.strokeStyle = '#2c3039'; ctx.strokeRect(x, y, 106, 48);
    const id = state.inventory[i];
    if (id && ITEMS[id]) {
      ITEMS[id].draw(ctx, x + 40, y + 20);
      ctx.fillStyle = C.ink; ctx.font = FONT(12);
      ctx.fillText(ITEMS[id].name, x + 58, y + 24);
    }
  }

  // dialogue line box
  ctx.fillStyle = '#07080b'; ctx.fillRect(0, DIALOGUE_Y, 1280, 100);
  ctx.strokeStyle = '#23252c'; ctx.beginPath(); ctx.moveTo(0, DIALOGUE_Y); ctx.lineTo(1280, DIALOGUE_Y); ctx.stroke();
  const line = activeLine(state);
  if (line) {
    ctx.fillStyle = C.ink; ctx.font = FONT(19);
    wrap(ctx, line, 40, DIALOGUE_Y + 34, 1180, 26);
  }
  if (state.flags.won) drawWinCard(ctx);
}

function activeLine(state) {
  if (state.dialogue) return state.dialogue;
  if (state.message) return state.message.text;
  if (state.flags.won) return 'Remy: "7-3-1-9. Click. The falcon is mine — and the night is yours, Gus."';
  return 'Remy: "Three rooms, one falcon. Start with the office."';
}

function wrap(ctx, text, x, y, max, lh) {
  const words = String(text).split(' '); let line = '', yy = y;
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > max) { ctx.fillText(line, x, yy); yy += lh; line = w; }
    else line = test;
  }
  if (line) ctx.fillText(line, x, yy);
  return yy;
}

// The cursor: a small glove-hand by default, a pointing hand over hotspots, an open hand over exits.
export function drawCursor(ctx, mx, my, hs) {
  ctx.save();
  ctx.strokeStyle = '#f2e6c7'; ctx.lineWidth = 2;
  if (hs && !hs.exit) {
    ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx, my - 24);
    ctx.lineTo(mx + 6, my - 18); ctx.lineTo(mx + 12, my - 12); ctx.stroke();
    ctx.beginPath(); ctx.arc(mx + 4, my - 2, 4, 0, 7); ctx.stroke();
  } else if (hs && hs.exit) {
    ctx.beginPath(); ctx.moveTo(mx, my + 8); ctx.lineTo(mx + 20, my + 8); ctx.moveTo(mx + 14, my + 4);
    ctx.lineTo(mx + 20, my + 8); ctx.lineTo(mx + 14, my + 12); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.arc(mx, my, 3, 0, 7); ctx.stroke();
  }
  ctx.restore();
}

export function labelFor(ctx, hs, mx, my) {
  if (!hs) return;
  const text = hs.exit ? `Go to ${hs.label}` : hs.label;
  ctx.font = FONT(14, 700);
  const w = ctx.measureText(text).width + 16;
  ctx.fillStyle = 'rgba(10,10,14,0.85)'; ctx.fillRect(mx + 16, my - 30, w, 24);
  ctx.fillStyle = C.brass; ctx.fillText(text, mx + 24, my - 13);
}

function drawWinCard(ctx) {
  ctx.fillStyle = 'rgba(5,6,8,0.82)'; ctx.fillRect(380, 150, 520, 230);
  ctx.strokeStyle = C.brass; ctx.lineWidth = 2; ctx.strokeRect(380, 150, 520, 230);
  ctx.fillStyle = C.ink; ctx.font = FONT(34, 700);
  ctx.fillText('THE MARLOWE JOB', 430, 210);
  ctx.font = FONT(18);
  ctx.fillText('You walked in with a key and out with a falcon.', 420, 250);
  ctx.fillStyle = C.brass; ctx.font = FONT(16, 700);
  ctx.fillText('Gus still has his coin. Sort of.', 420, 300);
  ctx.fillStyle = C.dim; ctx.font = FONT(14);
  ctx.fillText('Press R to crack the museum open again.', 420, 340);
}

// art.js — the painted scenes: every room background, Remy and Gus, drawn in canvas 2D.
// Noir palette: low lamplight pools, long shadows, one warm accent per room.

import { COLORS as C, FONT } from './config.js';
import { ROOMS } from './rooms.js';

function ground(ctx, x0, y0, x1, y1, color) {
  ctx.fillStyle = color; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
}

function pool(ctx, x, y, r, color) {   // a pool of lamplight
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

function figure(ctx, x, y, h, coat, hat) {  // silhouette detective pose
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(x - h * 0.16, y);
  ctx.lineTo(x - h * 0.22, y - h * 0.45);
  ctx.lineTo(x - h * 0.10, y - h * 0.62);
  ctx.lineTo(x + h * 0.10, y - h * 0.62);
  ctx.lineTo(x + h * 0.22, y - h * 0.45);
  ctx.lineTo(x + h * 0.16, y);
  ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y - h * 0.72, h * 0.11, 0, 7); ctx.fill();
  if (hat) {
    ctx.fillRect(x - h * 0.24, y - h * 0.82, h * 0.48, h * 0.045);
    ctx.fillRect(x - h * 0.13, y - h * 0.98, h * 0.26, h * 0.17);
  }
}

// --- office: desk, locker, chair, Gus slumped under a green-shaded lamp ---
function drawOffice(ctx) {
  ground(ctx, 0, 0, 1280, 420, C.wallOffice);
  ground(ctx, 0, 420, 1280, 560, C.floor);
  // wainscot + door to gallery
  ground(ctx, 0, 396, 1280, 24, '#1e1a15');
  ctx.fillStyle = '#332c22'; ctx.fillRect(1160, 240, 110, 290);
  ctx.fillStyle = '#241f18'; ctx.fillRect(1170, 250, 90, 280);
  // window blinds with city glow
  ctx.fillStyle = '#14110d'; ctx.fillRect(380, 60, 320, 200);
  for (let i = 0; i < 8; i++) ground(ctx, 384, 64 + i * 24, 696, 76 + i * 24, i % 2 ? '#2a2c38' : '#1c1e28');
  pool(ctx, 540, 150, 190, 'rgba(120,110,70,0.22)');
  // desk
  ctx.fillStyle = '#4a3b28'; ctx.fillRect(120, 340, 280, 30);
  ctx.fillStyle = '#33291c'; ctx.fillRect(135, 370, 26, 120); ctx.fillRect(360, 370, 26, 120);
  ctx.fillStyle = '#5a4830'; ctx.fillRect(170, 370, 30, 120);
  ctx.fillStyle = '#3a2f20'; ctx.fillRect(160, 368, 50, 8);
  // coffee cup
  ctx.fillStyle = '#cfc9b8'; ctx.fillRect(475, 335, 40, 42);
  ctx.fillStyle = '#20180f'; ctx.fillRect(480, 340, 30, 10);
  // locker
  ctx.fillStyle = '#39414a'; ctx.fillRect(640, 240, 130, 210);
  ctx.strokeStyle = '#22282e'; ctx.strokeRect(640, 240, 130, 210);
  ctx.fillStyle = '#22282e'; ctx.fillRect(648, 250, 114, 8); ctx.fillRect(648, 262, 114, 8);
  // lamp + cone of light
  ctx.fillStyle = '#3d5233'; ctx.beginPath(); ctx.moveTo(920, 250); ctx.lineTo(1010, 250); ctx.lineTo(965, 215); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2a3a24'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(965, 215); ctx.lineTo(965, 330); ctx.stroke();
  pool(ctx, 965, 300, 230, 'rgba(140,170,90,0.20)');
  // Gus, asleep on chair, slouched
  figure(ctx, 970, 470, 210, '#4a4238', true);
  ctx.fillStyle = C.shadow; ctx.beginPath(); ctx.ellipse(970, 472, 60, 12, 0, 0, 7); ctx.fill();
  // mug on desk in light pool
  pool(ctx, 300, 380, 140, 'rgba(200,160,60,0.14)');
}

// --- gallery: framed canvases, the falcon case, bench, vending machine ---
function drawGallery(ctx, state) {
  ground(ctx, 0, 0, 1280, 430, C.wallGallery);
  ground(ctx, 0, 430, 1280, 560, '#141420');
  pool(ctx, 520, 300, 260, 'rgba(150,170,210,0.16)');
  // founder mural
  ctx.fillStyle = '#232a44'; ctx.fillRect(80, 140, 240, 150);
  ctx.fillStyle = '#3a4468'; ctx.beginPath(); ctx.arc(200, 190, 34, 0, 7); ctx.fill();
  ctx.fillRect(160, 224, 80, 60);
  ctx.strokeStyle = '#0f1220'; ctx.lineWidth = 6; ctx.strokeRect(80, 140, 240, 150);
  // two side canvases
  for (const [x, y] of [[760, 130], [960, 130]]) {
    ctx.fillStyle = '#1a1f33'; ctx.fillRect(x, y, 140, 100);
    ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 3; ctx.strokeRect(x, y, 140, 100);
  }
  // doors
  ctx.fillStyle = '#101321'; ctx.fillRect(0, 270, 100, 260);
  ctx.fillStyle = '#101321'; ctx.fillRect(1140, 300, 120, 240);
  ctx.fillStyle = '#2a3040'; ctx.fillRect(1146, 306, 108, 228);
  // the falcon case (pedestal + glass box; pried open once caseOpen)
  ctx.fillStyle = '#2c2f3d'; ctx.fillRect(470, 400, 120, 30);
  if (state.flags.caseOpen) {
    ctx.fillStyle = 'rgba(150,190,220,0.18)'; ctx.fillRect(420, 210, 220, 190);
    ctx.strokeStyle = '#9db4c8'; ctx.lineWidth = 4; ctx.strokeRect(420, 210, 220, 190);
    // glass swung off its frame, resting against the pedestal
    ctx.save(); ctx.translate(430, 400); ctx.rotate(-0.5);
    ctx.fillStyle = 'rgba(180,210,230,0.30)'; ctx.fillRect(0, -150, 90, 150);
    ctx.strokeStyle = '#b9cede'; ctx.strokeRect(0, -150, 90, 150); ctx.restore();
    ctx.fillStyle = '#9aa4ad'; ctx.fillRect(505, 388, 34, 8);   // the cutter, left behind
    ctx.fillStyle = '#d8552e'; ctx.fillRect(500, 386, 8, 12);
    ctx.strokeStyle = '#5a4a33'; ctx.lineWidth = 3;             // pry marks
    ctx.beginPath(); ctx.moveTo(424, 214); ctx.lineTo(448, 240); ctx.stroke();
  } else {
    ctx.fillStyle = C.glass; ctx.fillRect(420, 210, 220, 190);
    ctx.strokeStyle = '#9db4c8'; ctx.lineWidth = 4; ctx.strokeRect(420, 210, 220, 190);
    // the falcon: a bird with an opal eye
    ctx.fillStyle = '#2a2320';
    ctx.beginPath();
    ctx.moveTo(530, 330); ctx.lineTo(515, 270); ctx.lineTo(540, 300); ctx.lineTo(555, 255);
    ctx.lineTo(570, 300); ctx.lineTo(590, 270); ctx.lineTo(575, 330); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#7fe0d0'; ctx.beginPath(); ctx.arc(552, 282, 6, 0, 7); ctx.fill();
    // wing hints so the bird reads as a falcon, not a crown
    ctx.strokeStyle = '#171310'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(540, 296); ctx.lineTo(520, 316); ctx.moveTo(566, 296); ctx.lineTo(586, 316); ctx.stroke();
  }
  pool(ctx, 530, 300, 160, 'rgba(140,230,215,0.10)');
  // bench
  ctx.fillStyle = '#5a3d26'; ctx.fillRect(760, 420, 200, 22);
  ctx.fillRect(770, 442, 18, 40); ctx.fillRect(930, 442, 18, 40);
  // vending machine with a flashlight slot glowing
  ctx.fillStyle = '#1e3448'; ctx.fillRect(990, 220, 120, 240);
  ctx.fillStyle = '#0d1822'; ctx.fillRect(1002, 234, 96, 130);
  ctx.fillStyle = '#d8552e'; ctx.fillRect(1002, 380, 96, 26);
  ctx.fillStyle = '#0a0f14'; ctx.fillRect(1010, 412, 44, 34);
  pool(ctx, 1050, 400, 130, 'rgba(216,85,46,0.16)');
  // cordon posts
  for (const x of [340, 700]) {
    ctx.strokeStyle = '#b8a24a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x, 470); ctx.lineTo(x, 420); ctx.stroke();
  }
}

// --- vault anteroom: dark stone, keypad, heavy door; lightsOn warms it ---
function drawVault(ctx, lightsOn) {
  ground(ctx, 0, 0, 1280, 440, lightsOn ? '#3a2c1f' : '#15110d');
  ground(ctx, 0, 440, 1280, 560, lightsOn ? '#241a12' : '#0c0a08');
  if (lightsOn) pool(ctx, 640, 280, 420, 'rgba(220,180,110,0.25)');
  // stone courses
  ctx.strokeStyle = lightsOn ? '#2a2018' : '#1a1510'; ctx.lineWidth = 2;
  for (let y = 60; y < 440; y += 56) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke(); }
  // fuse box
  ctx.fillStyle = lightsOn ? '#5c4a33' : '#2c241b'; ctx.fillRect(180, 180, 90, 130);
  ctx.fillStyle = '#14100c'; ctx.fillRect(192, 194, 66, 40);
  // the great door
  ctx.fillStyle = lightsOn ? '#4d3d2b' : '#1c1712'; ctx.fillRect(560, 150, 240, 300);
  ctx.fillStyle = lightsOn ? '#5f4c34' : '#241d16'; ctx.fillRect(575, 165, 210, 270);
  ctx.strokeStyle = '#0f0c08'; ctx.lineWidth = 8; ctx.strokeRect(575, 165, 210, 270);
  // keypad, glowing red then green when the code works
  ctx.fillStyle = '#1a1a1a'; ctx.fillRect(620, 240, 110, 150);
  ctx.fillStyle = '#0a0a0a'; ctx.fillRect(630, 250, 90, 60);
  ctx.fillStyle = lightsOn ? '#e04a3a' : '#401712'; ctx.fillRect(636, 256, 78, 20);
  ctx.fillStyle = '#333'; ctx.fillRect(630, 320, 90, 60);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    ctx.fillStyle = lightsOn ? '#c8b990' : '#4a4536';
    ctx.fillRect(640 + c * 26, 326 + r * 16, 16, 9);
  }
  // falcon stand inside the lit doorway when taken is possible
  if (lightsOn) {
    ctx.fillStyle = '#6b542f'; ctx.fillRect(940, 380, 60, 60);
    pool(ctx, 970, 380, 120, 'rgba(127,224,208,0.10)');
  }
}

export function drawScene(ctx, state) {
  if (state.room === 'office') drawOffice(ctx);
  else if (state.room === 'gallery') drawGallery(ctx, state);
  else drawVault(ctx, state.flags.lightsOn);

  // Remy, the player character, standing where the cursor last clicked
  drawRemy(ctx, state);

  // vignette: noir edges
  const g = ctx.createRadialGradient(640, 300, 260, 640, 300, 760);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 560);
}

export function drawRemy(ctx, state) {
  const x = state.remy ? state.remy.x : 300, y = 505;
  figure(ctx, x, y, 170, '#1d1f2b', true);
  ctx.strokeStyle = '#15161f'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, y - 122, 18, 0.6, 2.6); ctx.stroke(); // collar glint
  ctx.fillStyle = C.shadow; ctx.beginPath(); ctx.ellipse(x, y + 2, 46, 10, 0, 0, 7); ctx.fill();
}

// Hotspot outline when hovered: a hand-shaped marker plus label.
export function drawHotspotCursor(ctx, hs, alpha) {
  if (!hs || hs.exit) return;
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.strokeStyle = C.brass; ctx.lineWidth = 2;
  ctx.setLineDash([6, 5]); ctx.strokeRect(hs.x, hs.y, hs.w, hs.h);
  ctx.setLineDash([]);
  ctx.restore();
}

export function roomTitle(ctx, state) {
  ctx.fillStyle = 'rgba(10,10,14,0.9)'; ctx.fillRect(508, 562, 300, 22);
  ctx.fillStyle = C.ink; ctx.font = FONT(15, 700);
  ctx.fillText(ROOMS[state.room].name, 520, 578);
}

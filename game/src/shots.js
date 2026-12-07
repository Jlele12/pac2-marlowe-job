// shots.js — reproducible screenshot staging. ?shot=<name> sets up a real game state,
// pauses the loop, and exposes window.__shotReady so a headless browser can capture it.
// The screenshots are real renders of this code, never edits.

import { click, useOnGus } from './logic.js';
import { refreshObjective } from './state.js';
import { findHotspot } from './rooms.js';

function at(state, x, y) { state.remy = { x, y }; }

const STAGES = {
  // 1: office on entry, brass key just taken, objective visible, Remy by the desk
  office(state) {
    at(state, 300, 505);
    click(state, findHotspot(state, 200, 380));   // desk -> brass key
    state.hover = findHotspot(state, 200, 380);   // desk hotspot pinned for the cover render
    state.labelAlpha = 1;
    state.dialogue = null;
    state.message = null;
  },
  // 2: mid-conversation, Gus's case line on screen, coin + brass key in the strip
  dialogue(state) {
    at(state, 860, 505);
    state.inventory = ['brasskey', 'coin'];
    state.flags.metGus = true;
    state.used.bench = true;
    state.dialogue = 'Gus: "Brass key opens the gallery case. Inside: a glass cutter. The vault? My code — but nothing in this world is free."';
    state.message = null;
  },
  // 3: gallery, case cracked open, cutter taken, flashlight slot lit, hotspot on the case
  gallery(state) {
    state.room = 'gallery';
    at(state, 620, 505);
    state.inventory = ['coin', 'cutter'];
    state.flags.metGus = true;
    state.flags.toldAboutCase = true;
    state.flags.caseOpen = true;
    state.used.bench = true;
    state.hover = findHotspot(state, 500, 280);
    state.labelAlpha = 1;
    state.dialogue = null;
    state.message = { text: 'Remy: "One glass cutter, compliments of the museum."', clock: 9 };
  },
  // 4: vault anteroom, flashlight on, keypad code entered, falcon lifted — the win card
  vault(state) {
    state.room = 'vault';
    at(state, 400, 505);
    state.inventory = ['flashlight', 'falcon'];
    state.flags.lightsOn = true;
    state.flags.hasVaultCode = true;
    state.flags.caseOpen = true;
    state.flags.falconTaken = true;
    state.flags.won = true;
    state.dialogue = null;
    state.message = null;
    state.hover = null;
  },
};

export function stage(state, name) {
  if (!STAGES[name]) return false;
  STAGES[name](state);
  refreshObjective(state);
  return true;
}

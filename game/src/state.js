// state.js — the one mutable game state: flags, inventory, room, dialogue memory.
import { GUS_LINES } from './dialogue.js';

export function newState() {
  return {
    room: 'office',            // office | gallery | vault
    inventory: [],             // item ids
    used: {},                  // hotspotId -> true once consumed
    flags: {
      metGus: false,
      toldAboutCase: false,
      returnedCoin: false,
      hasVaultCode: false,
      caseOpen: false,
      lightsOn: false,
      falconTaken: false,
      won: false,
    },
    objective: 'Find a way out of the security office.',
    dialogue: null,            // active dialogue node
    hover: null,               // hotspot id under cursor
    labelAlpha: 0,
    message: null,             // transient Remy thought line, {text, clock}
    gusMood: 'asleep',         // asleep | chat | grateful
  };
}

export function has(state, item) { return state.inventory.includes(item); }

export function take(state, item, label) {
  state.inventory.push(item);
  say(state, `Pocketed the ${label}.`);
}

export function consume(state, item) {
  const i = state.inventory.indexOf(item);
  if (i >= 0) state.inventory.splice(i, 1);
}

export function say(state, text, seconds = 3.2) {
  state.message = { text, clock: seconds };
}

// The objective tracker rewrites itself as flags turn over.
export function refreshObjective(state) {
  const f = state.flags;
  if (f.won) state.objective = 'Done. Fly, Remy.';
  else if (f.falconTaken) state.objective = 'Get out with the falcon.';
  else if (f.hasVaultCode) state.objective = 'Open the vault: flashlight on the keypad, then the code.';
  else if (f.caseOpen) state.objective = 'Gus knows the vault code. Maybe he wants something.';
  else if (f.toldAboutCase) state.objective = 'Open the gallery case with the brass key.';
  else if (has(state, 'brasskey')) state.objective = 'Take the brass key to the gallery case.';
  else state.objective = 'Find a way out of the security office.';
}

// Gus remembers: returning his coin changes what he says and gives.
export function gusLines(state) {
  const f = state.flags;
  if (f.returnedCoin) return GUS_LINES.grateful;
  if (has(state, 'coin') || f.returnedCoin) return GUS_LINES.wantsCoin;
  if (f.metGus) return GUS_LINES.acquainted;
  return GUS_LINES.first;
}

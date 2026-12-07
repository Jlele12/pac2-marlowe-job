// logic.js — the puzzle graph: what every click does. One function per hotspot verb.

import { ROOMS } from './rooms.js';
import { has, take, consume, say, refreshObjective } from './state.js';
import { talkToGus } from './dialogue.js';

export function click(state, hs) {
  if (hs.exit) {
    if (hs.exit.to === 'vault' && !state.flags.caseOpen) {
      say(state, 'Remy: "Not yet. My kit is still in that case."');
      return;
    }
    state.room = hs.exit.to;
    state.hover = null;
    if (state.room === 'vault' && !state.flags.lightsOn) {
      say(state, 'Remy: "Pitch black down here. Some light would help."');
    }
    refreshObjective(state);
    return;
  }
  const h = HANDLERS[hs.id];
  if (h) h(state);
  refreshObjective(state);
}

const HANDLERS = {
  desk(state) {
    if (state.used.desk) { say(state, 'Remy: "Cleaned out. Almost."'); return; }
    state.used.desk = true;
    take(state, 'brasskey', 'brass key');
  },
  drawer(state) { say(state, 'Remy: "Just Gus\'s lunch. Tuna. Again."'); },
  locker(state) { say(state, 'Remy: "Locked. Locker room gossip says Gus keeps his secrets in his pockets anyway."'); },
  coffee(state) { say(state, 'Remy: "Cold enough to skate on. Gus has been out here a while."'); },
  gus(state) {
    const line = talkToGus(state);
    say(state, line, 4.5);
    state.dialogue = line;
  },
  case(state) {
    if (state.flags.caseOpen) { say(state, 'Remy: "Empty now. Just my fingerprints."'); return; }
    if (!has(state, 'brasskey')) { say(state, 'Remy: "Brass lock, brass key. Somewhere in that office."'); return; }
    state.flags.caseOpen = true;
    consume(state, 'brasskey');
    take(state, 'cutter', 'glass cutter');
    say(state, 'Remy: "One glass cutter, compliments of the museum."');
  },
  bench(state) {
    if (state.used.bench) { say(state, 'Remy: "Nothing left but gum."'); return; }
    state.used.bench = true;
    take(state, 'coin', 'lucky coin');
    say(state, 'Remy: "A coin. And a note: \'Gus\'s — touch it and I\'ll know.\'"');
  },
  vend(state) {
    if (has(state, 'flashlight')) {
      say(state, 'Remy: "One flashlight was enough. The machine hums, unimpressed."');
    } else {
      take(state, 'flashlight', 'flashlight');
      say(state, 'Remy: "A flashlight, on the house — the coin slot jammed years ago."');
    }
    state.used.vend = true;
  },
  mural(state) { say(state, 'Remy: "The founder, painted taller than he ever stood. Museums."'); },
  switch(state) {
    if (state.flags.lightsOn) { say(state, 'Remy: "Lit. The dark was worse company."'); return; }
    if (!has(state, 'flashlight')) { say(state, 'Remy: "Fuse is blown. No spare, no light."'); return; }
    state.flags.lightsOn = true;
    say(state, 'Remy: "Flashlight beam on. Hello, keypad."');
  },
  keypad(state) {
    if (state.flags.falconTaken || state.flags.won) { say(state, 'Remy: "Its job is done."'); return; }
    if (!state.flags.hasVaultCode) { say(state, 'Remy: "Four digits. Gus knows them; Gus wants his coin."'); return; }
    state.flags.falconTaken = true;
    state.flags.won = true;
    say(state, 'Remy: "7-3-1-9. Click. The falcon is mine — and the night is yours, Gus."', 6);
  },
  vaultdoor(state) {
    say(state, state.flags.won
      ? 'Remy: "Open. The hard part is done."'
      : 'Remy: "Steel. It only talks to the keypad."');
  },
  falcon(state) {
    if (state.flags.falconTaken) return;
    take(state, 'falcon', 'Opal Falcon');
    state.flags.falconTaken = true;
    state.flags.won = true;
    say(state, 'Remy: "The Opal Falcon. Twenty years of wanting, ten seconds of taking."', 6);
  },
};

// Give the item back to Gus when the player clicks him holding the coin.
export function useOnGus(state) {
  if (has(state, 'coin')) {
    consume(state, 'coin');
    state.flags.returnedCoin = true;
    state.flags.hasVaultCode = true;
    say(state, 'Gus: "CODE: 7-3-1-9. Don\'t say I never gave you nothing."', 5);
    refreshObjective(state);
    return true;
  }
  return false;
}

export const ROOM_LIST = ROOMS;

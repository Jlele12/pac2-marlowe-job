// rooms.js — the three rooms and their hotspots. Each hotspot: id, label, x, y, w, h.
// The vault room is dark until the flashlight is used; hotspots appear when lit.

export const ROOMS = {
  office: {
    name: 'Security Office',
    exits: [{ to: 'gallery', label: 'Gallery', x: 1180, y: 300, w: 90, h: 160 }],
    hotspots: [
      { id: 'desk',       label: 'Gus\'s desk',      x: 130, y: 330, w: 260, h: 140 },
      { id: 'drawer',     label: 'Desk drawer',      x: 170, y: 430, w: 120, h: 60, hidden: 'drawer' },
      { id: 'locker',     label: 'Locker',           x: 640, y: 250, w: 130, h: 200 },
      { id: 'gus',        label: 'Gus (night guard)',x: 900, y: 300, w: 160, h: 210, actor: true },
      { id: 'coffee',     label: 'Cold coffee',      x: 470, y: 360, w: 70,  h: 50 },
    ],
  },
  gallery: {
    name: 'Main Gallery',
    exits: [
      { to: 'office', label: 'Office', x: 10, y: 300, w: 90, h: 160 },
      { to: 'vault',  label: 'Vault stairs', x: 1150, y: 340, w: 110, h: 150 },
    ],
    hotspots: [
      { id: 'case',    label: 'Opal falcon case', x: 420, y: 210, w: 220, h: 190 },
      { id: 'bench',   label: 'Visitor bench',    x: 760, y: 380, w: 200, h: 90 },
      { id: 'vend',    label: 'Vending machine',  x: 990, y: 220, w: 120, h: 240 },
      { id: 'mural',   label: 'Mural of the founder', x: 80, y: 140, w: 240, h: 150 },
    ],
  },
  vault: {
    name: 'Vault Anteroom',
    exits: [{ to: 'gallery', label: 'Back to gallery', x: 10, y: 300, w: 90, h: 160 }],
    dark: true,
    hotspots: [
      { id: 'switch',  label: 'Fuse box',       x: 180, y: 180, w: 90, h: 130 },
      { id: 'keypad',  label: 'Vault keypad',   x: 620, y: 240, w: 110, h: 150, needsLight: true },
      { id: 'vaultdoor', label: 'Vault door',   x: 560, y: 150, w: 240, h: 300, needsLight: true },
      { id: 'falcon',  label: 'The Opal Falcon', x: 640, y: 280, w: 90, h: 110, needsLight: true, hidden: 'falcon' },
    ],
  },
};

export function hotspotVisible(state, hs) {
  const r = ROOMS[state.room];
  if (hs.needsLight && !state.flags.lightsOn) return false;
  if (hs.id === 'drawer' && state.used.desk) return true;
  if (hs.id === 'drawer') return false;
  if (hs.id === 'falcon') return state.flags.caseOpen && !state.flags.falconTaken;
  return true;
}

export function findHotspot(state, x, y) {
  const r = ROOMS[state.room];
  for (const hs of r.hotspots) {
    if (!hotspotVisible(state, hs)) continue;
    if (x >= hs.x && x <= hs.x + hs.w && y >= hs.y && y <= hs.y + hs.h) return hs;
  }
  for (const ex of r.exits) {
    if (x >= ex.x && x <= ex.x + ex.w && y >= ex.y && y <= ex.y + ex.h)
      return { id: 'exit', label: ex.label, exit: ex };
  }
  return null;
}

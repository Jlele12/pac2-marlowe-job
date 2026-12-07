// config.js — every tuning constant for The Marlowe Job in one place.
export const WIDTH = 1280;
export const HEIGHT = 720;

// Layout bands (y ranges) so rooms, HUD and dialogue never fight for pixels.
export const SCENE_TOP = 0;
export const SCENE_BOTTOM = 560;   // painted scene lives above this line
export const HUD_Y = 560;          // inventory strip + objective tracker
export const DIALOGUE_Y = 620;     // dialogue line box

export const COLORS = {
  night: '#0b0d12',
  wallOffice: '#2b2620',
  wallGallery: '#1c2030',
  wallVault: '#241d18',
  floor: '#171310',
  brass: '#c9a227',
  ink: '#e8dfc8',
  dim: '#8a8070',
  accent: '#d8552e',
  ok: '#7fb069',
  glass: 'rgba(150,190,220,0.35)',
  shadow: 'rgba(0,0,0,0.45)',
};

export const FONT = (size, weight = 400) =>
  `${weight} ${size}px Georgia, 'Times New Roman', serif`;

// Interaction tuning: hotspot hit radius and hover label fade.
export const HIT_PAD = 10;
export const LABEL_FADE = 0.18;   // seconds

// Screenshot staging scene names (shots.js drives ?shot=<name>).
export const SHOTS = ['office', 'dialogue', 'gallery', 'vault'];

// Shots 1–3: where everything sits. Data only — the paint lives in
// voyagepaint.js. Keeping the layout in one place means a spec review can check
// every coordinate against the brief without reading a single draw call.

export const ISLANDS_SAIL = [
  { x: 115, y: 268, label: 'MARROW CAY' },
  { x: 468, y: 138, label: 'GULLREST' },
  { x: 862, y: 212, label: 'SALTPIRE' },
  { x: 112, y: 598, label: 'COPPERLAW REACH' },
  { x: 498, y: 662, label: 'WRECKBELL SOUND' },
];

export const ISLANDS_BATTLE = [
  { x: 115, y: 198, label: 'MARROW CAY' },
  { x: 112, y: 598, label: 'COPPERLAW REACH' },
];

export const SHIP_SAIL = { x: 355, y: 438 };
export const SHIP_BATTLE = { x: 350, y: 425 };
export const MUZZLE_SAIL = { x: 460, y: 432 };
export const MUZZLE_BATTLE = { x: 455, y: 427 };

export const MISS_POINT = { x: 700, y: 168 };
export const BEFORE_END = { x: 800, y: 255 };
export const TARGET = { x: 880, y: 320 };

export const SLOOP_SAIL = { x: 1055, y: 300 };
export const SLOOP_BATTLE = { x: 1075, y: 295 };

export const COMPASS_SAIL = { x: 1130, y: 465, r: 60, deg: 315 };
export const COMPASS_BATTLE = { x: 1130, y: 455, r: 58, deg: 270 };

export const CHART_SAIL = { x: 828, y: 522, w: 392, h: 222 };
export const CHART_BATTLE = { x: 828, y: 592, w: 392, h: 158 };

// The six dumped crates: a neat row, each with its own ripple ring. The row
// sits at y 585–629; the label sits at y 640–660; the island labels stay clear.
export const CRATE_ROW = {
  centers: [262, 337, 412, 487, 562, 637],
  top: 585,
  w: 54,
  h: 44,
  ringY: 633,
  label: { x: 450, y: 660 },
};

export const CARDS = [
  { x: 100, w: 295 },
  { x: 492, w: 295 },
  { x: 884, w: 295 },
];
export const CARD_TOP = 185;
export const CARD_H = 350;

export function cardAt(i) {
  return { x: CARDS[i].x, y: CARD_TOP, w: CARDS[i].w, h: CARD_H };
}

export function cardIndexAt(px, py) {
  for (let i = 0; i < 3; i++) {
    const c = cardAt(i);
    if (px >= c.x && px <= c.x + c.w && py >= c.y && py <= c.y + c.h) return i;
  }
  return -1;
}

export const SAIL_ON = { x: 560, y: 662, w: 160, h: 48 };

export function inside(r, px, py) {
  return px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h;
}

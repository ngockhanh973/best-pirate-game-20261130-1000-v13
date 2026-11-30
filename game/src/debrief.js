// Shot 4 — the tally: ledger rows, graph series, next-voyage choices, and the
// status line. Data only; debriefpaint.js draws it. The ledger must add up:
// 1240 − 180 + 1400 + 640 − 240 = 2860.

import { ledgerRows, finalGold, heelSeries, windSeries, profitOf } from './canon.js';

export const NEXT_VOYAGES = [
  'SAIL NORTH — ICE & IVORY',
  'SAIL EAST — SPICE & STORM',
  'SAIL SOUTH — WRECK & GOLD',
];

export function tallyRows() {
  return ledgerRows();
}

export function tallyFinal() {
  return finalGold();
}

export function statusLine(v) {
  return `HULL ${v.hull}% · HEEL 20° → 9° · WIND NW 14 → W 18 · PROFIT ${profitOf(v).toLocaleString('en-US')}g`;
}

// Map a series onto a graph box: x spread evenly, y from the value range.
// Returns dots with their values, ready to draw with labels 14px above.
export function graphDots(values, box, min, max) {
  const inner = 18;
  return values.map((val, i) => {
    const x = box.x + 30 + (i * (box.w - 60)) / (values.length - 1);
    const y = box.y + box.h - inner - ((val - min) / (max - min)) * (box.h - 40);
    return { x, y, val };
  });
}

export function heelDots(box) {
  return graphDots(heelSeries(), box, 5, 22);
}

export function windDots(box) {
  return graphDots(windSeries(), box, 10, 20);
}

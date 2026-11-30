// Navigation instruments: the six-port chart inset and the compass windrose.
// The chart is the same instrument in every shot — same ports, same route —
// only its size changes.

import { INK, data } from './theme.js';
import { PORT_NAMES, ROUTE } from './canon.js';

const GRID = {
  MARROW: [0.16, 0.44],
  GULLREST: [0.5, 0.32],
  SALTPIRE: [0.84, 0.32],
  COPPERLAW: [0.16, 0.74],
  WRECKBELL: [0.5, 0.74],
  BLACKTIDE: [0.84, 0.74],
};

export function paintChart(ctx, x, y, w, h) {
  const compact = h < 180;
  ctx.fillStyle = INK.seaDeep;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 10);
  ctx.fill();
  ctx.strokeStyle = INK.enemyDark;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = INK.gold;
  ctx.font = data(compact ? 16 : 20);
  ctx.fillText('CHART — 6 PORTS', x + 16, y + (compact ? 26 : 30));
  const labelSize = compact ? 13 : 16;
  ctx.font = data(labelSize, 600);
  for (const name of PORT_NAMES) {
    const [fx, fy] = GRID[name];
    const px = x + fx * w;
    const py = y + fy * h;
    ctx.fillStyle = INK.cream;
    ctx.textAlign = 'center';
    // Row 1 labels sit above their dots; row 2 labels sit below — the route
    // line climbs from COPPERLAW to GULLREST, so a label above a row-2 dot
    // would be struck through by it.
    const below = fy > 0.5;
    ctx.fillText(name, px, below ? py + 26 : py - 12);
    ctx.fillStyle = ROUTE.includes(name) ? INK.gold : INK.cream;
    ctx.beginPath();
    ctx.arc(px, py, ROUTE.includes(name) ? 7 : 5.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = INK.gold;
  ctx.lineWidth = 3;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  for (const name of ROUTE) {
    const [fx, fy] = GRID[name];
    const px = x + fx * w;
    const py = y + fy * h;
    if (name === ROUTE[0]) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
}

// Compass: 0° is north, clockwise. NW is 315°, W is 270°.
export function paintCompass(ctx, cx, cy, r, deg) {
  ctx.fillStyle = 'rgba(10, 31, 44, 0.72)';
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = INK.cream;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(243, 234, 210, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, r - 14, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = INK.cream;
  ctx.font = data(16, 700);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('N', cx, cy - r + 9);
  ctx.fillText('S', cx, cy + r - 9);
  ctx.fillText('E', cx + r - 9, cy);
  ctx.fillText('W', cx - r + 9, cy);
  const a = ((deg - 90) * Math.PI) / 180;
  const tx = cx + Math.cos(a) * (r - 20);
  const ty = cy + Math.sin(a) * (r - 20);
  const bx = cx - Math.cos(a) * (r - 30);
  const by = cy - Math.sin(a) * (r - 30);
  ctx.fillStyle = INK.gold;
  ctx.strokeStyle = INK.parchmentEdge;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(tx, ty);
  ctx.lineTo(bx + Math.cos(a + Math.PI / 2) * 7, by + Math.sin(a + Math.PI / 2) * 7);
  ctx.lineTo(bx + Math.cos(a - Math.PI / 2) * 7, by + Math.sin(a - Math.PI / 2) * 7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK.cream;
  ctx.beginPath();
  ctx.arc(cx, cy, 4, 0, Math.PI * 2);
  ctx.fill();
}

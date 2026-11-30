// Gunnery: the cannon arcs, the target rings, muzzle flash, splashes, damage.
// The thesis lives here — an arc that bends with heel and misses, then straightens
// after the dump and lands. Red dashed ~6px for the miss, gold solid ~7px for the
// hit, both bent 80px off the straight line.

import { INK, data } from './theme.js';

function controlPoint(x0, y0, x1, y1, bend) {
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2;
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  return { x: mx + (dy / len) * -bend, y: my + (-dx / len) * -bend };
}

function arcPath(ctx, x0, y0, x1, y1, bend) {
  const c = controlPoint(x0, y0, x1, y1, bend);
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo(c.x, c.y, x1, y1);
}

export function paintMissArc(ctx, x0, y0, x1, y1, bend = 80) {
  ctx.strokeStyle = '#C93A26';
  ctx.lineWidth = 6;
  ctx.setLineDash([14, 10]);
  ctx.lineCap = 'round';
  arcPath(ctx, x0, y0, x1, y1, bend);
  ctx.stroke();
  ctx.setLineDash([]);
}

export function paintHitArc(ctx, x0, y0, x1, y1, bend = 80) {
  ctx.strokeStyle = INK.gold;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  arcPath(ctx, x0, y0, x1, y1, bend);
  ctx.stroke();
}

// Three concentric rings on the target point.
export function paintTarget(ctx, x, y) {
  const rings = [
    [92, 3, 0.9],
    [60, 2.5, 0.75],
    [28, 2, 0.9],
  ];
  for (const [r, w, a] of rings) {
    ctx.strokeStyle = `rgba(243, 234, 210, ${a})`;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = INK.cream;
  ctx.beginPath();
  ctx.arc(x, y, 5, 0, Math.PI * 2);
  ctx.fill();
}

// The miss mark: a red ring with an X where the ranging shot went wide.
export function paintMissMark(ctx, x, y) {
  ctx.strokeStyle = '#C93A26';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x, y, 24, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 11, y - 11);
  ctx.lineTo(x + 11, y + 11);
  ctx.moveTo(x + 11, y - 11);
  ctx.lineTo(x - 11, y + 11);
  ctx.stroke();
}

export function paintMuzzle(ctx, x, y) {
  ctx.fillStyle = INK.sun;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const r = i % 2 === 0 ? 26 : 11;
    const px = x + Math.cos(a) * r;
    const py = y + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function paintSplash(ctx, x, y) {
  ctx.strokeStyle = 'rgba(234, 242, 238, 0.85)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (const [dx, r] of [[-16, 12], [0, 18], [16, 12]]) {
    ctx.beginPath();
    ctx.arc(x + dx, y, r, Math.PI, 0);
    ctx.stroke();
  }
}

export function paintDamage(ctx, x, y, text, color = '#E85A44', size = 28) {
  ctx.font = data(size, 800);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.lineWidth = 5;
  ctx.strokeStyle = 'rgba(10, 31, 44, 0.9)';
  ctx.strokeText(text, x, y);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}

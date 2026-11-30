// The charted sea: dusk sky, chart-grid water, swell, islands, wake, ripples.
// Everything here is surface — no game numbers, only the look of the water.
// Swell marks come from a fixed seed so every render is identical.

import { INK, W, H, data } from './theme.js';

function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SWELL = (() => {
  const rnd = mulberry32(13);
  const marks = [];
  for (let i = 0; i < 90; i++) {
    marks.push({ x: 30 + rnd() * (W - 60), y: 130 + rnd() * (H - 170), len: 26 + rnd() * 42 });
  }
  return marks;
})();

export function paintSky(ctx, withSun = true) {
  const g = ctx.createLinearGradient(0, 0, 0, 104);
  g.addColorStop(0, INK.skyTop);
  g.addColorStop(1, INK.skyLow);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 104);
  if (!withSun) return;
  ctx.fillStyle = INK.sunHalo;
  ctx.beginPath();
  ctx.arc(470, 62, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK.sun;
  ctx.beginPath();
  ctx.arc(470, 62, 33, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(244, 201, 93, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(470, 62, 40, 0, Math.PI * 2);
  ctx.stroke();
}

export function paintSea(ctx) {
  ctx.fillStyle = INK.sea;
  ctx.fillRect(0, 104, W, H - 104);
  ctx.strokeStyle = INK.chartLine;
  ctx.lineWidth = 1;
  for (let x = 64; x < W; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 104);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 168; y < H; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  ctx.strokeStyle = INK.contour;
  ctx.lineWidth = 1.5;
  for (const [cx, cy, rx, ry] of [[640, 470, 560, 150], [640, 470, 380, 96], [300, 640, 300, 90]]) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(234, 242, 238, 0.34)';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  for (const m of SWELL) {
    ctx.beginPath();
    ctx.moveTo(m.x, m.y);
    ctx.lineTo(m.x + m.len, m.y);
    ctx.stroke();
  }
}

export function paintIsland(ctx, x, y, label) {
  ctx.fillStyle = INK.sand;
  ctx.beginPath();
  ctx.ellipse(x, y, 78, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK.sandDot;
  ctx.beginPath();
  ctx.arc(x - 26, y - 2, 4, 0, Math.PI * 2);
  ctx.arc(x + 24, y + 2, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK.cream;
  ctx.font = data(20, 700);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(label, x, y + 52);
}

// Wake: three strokes a side, fanning out behind the stern. The rudder bends
// the fan — the helm answers at once, the wake proves it.
export function paintWake(ctx, x, y, rudder) {
  ctx.strokeStyle = 'rgba(234, 242, 238, 0.55)';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  const bend = rudder * 26;
  for (let i = 0; i < 3; i++) {
    const dy = 12 + i * 13;
    ctx.beginPath();
    ctx.moveTo(x - 118, y + 6 - dy * 0.4);
    ctx.lineTo(x - 190 - i * 26, y + 2 - dy + bend * 0.3);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 118, y + 10 + dy * 0.4);
    ctx.lineTo(x - 190 - i * 26, y + 8 + dy + bend * 0.3);
    ctx.stroke();
  }
}

// A ripple ring under one floating crate: a thin white ellipse, wider than the
// crate, peeking out below it. Painted before the crate so the crate sits in it.
export function paintRipple(ctx, x, y, rx = 32, ry = 7) {
  ctx.strokeStyle = 'rgba(234, 242, 238, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.stroke();
}

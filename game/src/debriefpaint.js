// Shot 4 — the tally, painted. A parchment chart pinned over the dusk sea:
// the ledger on the right, the voyage chart + heel/wind graphs on the left,
// three next voyages at the bottom. Same chrome at the foot: hint + footer.

import { INK, display, data, hand } from './theme.js';
import { paintSky, paintSea } from './sea.js';
import { panel, paintHint, paintFooter, pill } from './panels.js';
import { paintChart } from './nav.js';
import { tallyRows, tallyFinal, statusLine, heelDots, windDots, NEXT_VOYAGES } from './debrief.js';

function txt(ctx, s, x, y, font, color, align = 'center') {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(s, x, y);
}

function graphBox(ctx, box, axis, dots, color) {
  ctx.fillStyle = '#F7EFDA';
  ctx.beginPath();
  ctx.roundRect(box.x, box.y, box.w, box.h, 10);
  ctx.fill();
  ctx.strokeStyle = INK.parchmentEdge;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  txt(ctx, axis, box.x + 12, box.y + 22, data(16), INK.textOnParchment, 'left');
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  dots.forEach((d, i) => {
    if (i === 0) ctx.moveTo(d.x, d.y);
    else ctx.lineTo(d.x, d.y);
  });
  ctx.stroke();
  for (const d of dots) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(d.x, d.y, 5, 0, Math.PI * 2);
    ctx.fill();
    txt(ctx, String(d.val), d.x, d.y - 18, data(16, 800), color);
  }
}

export function paintTally(ctx, v) {
  paintSky(ctx);
  paintSea(ctx);
  panel(ctx, 88, 38, 1104, 708);
  txt(ctx, 'THE TALLY', 640, 105, display(40), INK.textOnParchment);
  txt(ctx, `GOLD ${tallyFinal().toLocaleString('en-US')}`, 640, 152, display(34), INK.goldDeep);
  pill(ctx, 540, 168, 200, 42, INK.gold, null);
  txt(ctx, '★ NEW BEST', 640, 197, display(22), INK.textOnParchment);
  txt(ctx, 'THE VOYAGE', 145, 248, display(24), INK.textOnParchment, 'left');
  paintChart(ctx, 145, 262, 355, 185);
  txt(ctx, 'Copperlaw Reach → Gullrest → Saltpire', 145, 472, hand(18), INK.textOnParchmentSoft, 'left');
  graphBox(ctx, { x: 145, y: 492, w: 170, h: 110 }, 'HEEL °', heelDots({ x: 145, y: 492, w: 170, h: 110 }), INK.danger);
  graphBox(ctx, { x: 330, y: 492, w: 170, h: 110 }, 'WIND kt', windDots({ x: 330, y: 492, w: 170, h: 110 }), INK.gauge);
  txt(ctx, 'LEDGER', 540, 248, display(24), INK.textOnParchment, 'left');
  const rows = tallyRows();
  rows.forEach((row, i) => {
    const y = 292 + i * 44;
    txt(ctx, row.label, 540, y, data(22), INK.textOnParchment, 'left');
    txt(ctx, row.shown, 1140, y, data(22), INK.textOnParchment, 'right');
  });
  ctx.strokeStyle = INK.textOnParchment;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(540, 492);
  ctx.lineTo(1140, 492);
  ctx.stroke();
  txt(ctx, 'FINAL GOLD', 540, 540, display(28), INK.textOnParchment, 'left');
  txt(ctx, tallyFinal().toLocaleString('en-US'), 1140, 540, display(28), INK.textOnParchment, 'right');
  txt(ctx, statusLine(v), 540, 572, data(19), INK.textOnParchment, 'left');
  txt(ctx, 'NEXT VOYAGE — PICK 1 OF 3', 540, 622, display(24), INK.textOnParchment, 'left');
  NEXT_VOYAGES.forEach((choice, i) => {
    txt(ctx, `${i + 1} · ${choice}`, 540, 658 + i * 32, data(21), INK.textOnParchment, 'left');
  });
  paintHint(ctx);
  paintFooter(ctx);
}

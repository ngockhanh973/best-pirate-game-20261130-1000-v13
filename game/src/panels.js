// HUD: parchment chart-pins, the ballast gauge, the hint line, and the footer
// identity imprint. The footer sits bottom-left under the hint on every shot —
// baseline 7px above the frame edge, clear of the hint above it and the ballast
// bar to its right.

import { INK, FOOTER_LINE, display, data, hand } from './theme.js';
import { BALLAST_CAP } from './canon.js';

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function panel(ctx, x, y, w, h) {
  rr(ctx, x, y, w, h, 14);
  ctx.fillStyle = INK.parchment;
  ctx.fill();
  ctx.strokeStyle = INK.parchmentEdge;
  ctx.lineWidth = 2;
  ctx.stroke();
}

export function pill(ctx, x, y, w, h, fill, stroke) {
  rr(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

function gold(n) {
  return n.toLocaleString('en-US');
}

export function paintShipPanel(ctx, v) {
  panel(ctx, 24, 16, 380, 150);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = INK.textOnParchment;
  ctx.font = display(32);
  ctx.fillText('BRINE MERIDIAN', 44, 56);
  ctx.font = data(24);
  ctx.fillText(`GOLD ${gold(v.gold)}`, 44, 90);
  ctx.font = data(22);
  ctx.fillText(`HULL ${v.hull}%`, 44, 122);
  const bx = 172;
  const bw = 176;
  ctx.fillStyle = '#D8C89E';
  ctx.fillRect(bx, 108, bw, 14);
  ctx.fillStyle = v.hull > 50 ? INK.gauge : INK.danger;
  ctx.fillRect(bx, 108, (bw * v.hull) / 100, 14);
  ctx.strokeStyle = INK.parchmentEdge;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(bx, 108, bw, 14);
  ctx.fillStyle = INK.textOnParchment;
  ctx.font = data(21);
  ctx.fillText(`CREW ${v.crew} · CACAO ${v.cacao} · POWDER ${v.powder}`, 44, 152);
}

export function paintWindPanel(ctx, v) {
  panel(ctx, 876, 16, 380, 150);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = INK.textOnParchment;
  ctx.font = display(30);
  ctx.fillText(`HEEL ${v.heel}°`, 900, 56);
  ctx.font = display(28);
  ctx.fillText(`SPEED ${v.speed.toFixed(1)} kn`, 900, 90);
  ctx.font = display(26);
  ctx.fillText(`WIND ${v.windDir} ${v.windKt} kt`, 900, 122);
  ctx.fillStyle = INK.textOnParchmentSoft;
  ctx.font = data(17, 600);
  ctx.fillText(`Reload ${v.reload.toFixed(1)}s · Kills ${v.kills} · Ports ${v.ports}/6`, 900, 150);
}

// Ballast: the label on top, a 16px track below, the percent at the right end.
// The fill width is the exact fraction ballast / 120t.
export function paintBallast(ctx, v) {
  panel(ctx, 370, 754, 460, 44);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = INK.textOnParchment;
  ctx.font = data(19);
  ctx.fillText(`BALLAST ${v.ballast}t / ${BALLAST_CAP}t · HEEL ${v.heel}°`, 600, 770);
  const pct = v.ballast / BALLAST_CAP;
  ctx.fillStyle = '#D8C89E';
  ctx.fillRect(390, 776, 380, 16);
  ctx.fillStyle = INK.gauge;
  ctx.fillRect(390, 776, 380 * pct, 16);
  ctx.strokeStyle = INK.parchmentEdge;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(390, 776, 380, 16);
  ctx.textAlign = 'right';
  ctx.font = data(17);
  ctx.fillText(`${Math.round(pct * 100)}%`, 822, 790);
}

export function paintHint(ctx) {
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = INK.cream;
  ctx.font = data(20);
  ctx.fillText('WASD HELM · SPACE FIRE · C DUMP', 24, 772);
}

// Footer identity: small italic imprint, bottom-left, under the hint.
export function paintFooter(ctx) {
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = 'rgba(243, 234, 210, 0.88)';
  ctx.font = hand(15);
  ctx.fillText(FOOTER_LINE, 24, 793);
}

export function paintMissPill(ctx) {
  pill(ctx, 140, 198, 320, 34, 'rgba(10, 31, 44, 0.88)', INK.gold);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = INK.cream;
  ctx.font = data(17);
  ctx.fillText('ARC BENDS WITH HEEL — MISS', 300, 221);
}

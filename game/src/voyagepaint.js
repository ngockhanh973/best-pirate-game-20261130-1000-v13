// Shots 1–3, painted from voyage.js layout + canon state. Every shot ends with
// the same three lines at the bottom: ballast gauge, hint, footer identity.

import { INK, display, data, hand } from './theme.js';
import { CARDS } from './canon.js';
import { paintSky, paintSea, paintIsland, paintWake, paintRipple } from './sea.js';
import { paintBrig, paintSloop } from './ships.js';
import { paintMissArc, paintHitArc, paintTarget, paintMissMark, paintMuzzle, paintSplash, paintDamage } from './guns.js';
import { panel, pill, paintShipPanel, paintWindPanel, paintBallast, paintHint, paintFooter, paintMissPill } from './panels.js';
import { paintChart, paintCompass } from './nav.js';
import * as L from './voyage.js';

function txt(ctx, s, x, y, font, color, align = 'center') {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(s, x, y);
}

function chrome(ctx, v) {
  paintShipPanel(ctx, v);
  paintWindPanel(ctx, v);
  paintBallast(ctx, v);
  paintHint(ctx);
  paintFooter(ctx);
}

export function paintSail(ctx, v) {
  paintSky(ctx);
  paintSea(ctx);
  for (const isl of L.ISLANDS_SAIL) paintIsland(ctx, isl.x, isl.y, isl.label);
  paintWake(ctx, L.SHIP_SAIL.x, L.SHIP_SAIL.y + 8, v.rudder);
  paintBrig(ctx, L.SHIP_SAIL.x, L.SHIP_SAIL.y, v.heel);
  ctx.strokeStyle = 'rgba(243, 234, 210, 0.85)';
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.moveTo(472, 440);
  ctx.lineTo(556, 440);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = INK.cream;
  ctx.beginPath();
  ctx.moveTo(556, 432);
  ctx.lineTo(572, 440);
  ctx.lineTo(556, 448);
  ctx.closePath();
  ctx.fill();
  paintMissArc(ctx, L.MUZZLE_SAIL.x, L.MUZZLE_SAIL.y, L.MISS_POINT.x, L.MISS_POINT.y);
  paintMissMark(ctx, L.MISS_POINT.x, L.MISS_POINT.y);
  if (v.ranged) {
    paintMuzzle(ctx, L.MUZZLE_SAIL.x, L.MUZZLE_SAIL.y);
    paintSplash(ctx, L.MISS_POINT.x, L.MISS_POINT.y + 34);
  }
  paintMissPill(ctx);
  paintSloop(ctx, L.SLOOP_SAIL.x, L.SLOOP_SAIL.y);
  txt(ctx, 'CRIMSON SLOOP', L.SLOOP_SAIL.x, 392, data(22), INK.cream);
  paintCompass(ctx, L.COMPASS_SAIL.x, L.COMPASS_SAIL.y, L.COMPASS_SAIL.r, L.COMPASS_SAIL.deg);
  pill(ctx, 795, 448, 190, 40, 'rgba(10, 31, 44, 0.88)', INK.gold);
  txt(ctx, 'ENEMY 2.1 nm', 890, 474, data(18), INK.cream);
  txt(ctx, 'BRINE MERIDIAN', L.SHIP_SAIL.x, 540, data(22), INK.cream);
  paintChart(ctx, L.CHART_SAIL.x, L.CHART_SAIL.y, L.CHART_SAIL.w, L.CHART_SAIL.h);
  chrome(ctx, v);
}

function paintCrate(ctx, cx, top) {
  paintRipple(ctx, cx, L.CRATE_ROW.ringY);
  ctx.fillStyle = '#7A4A22';
  ctx.fillRect(cx - 27, top, L.CRATE_ROW.w, L.CRATE_ROW.h);
  ctx.strokeStyle = '#4A2C12';
  ctx.lineWidth = 3;
  ctx.strokeRect(cx - 27, top, L.CRATE_ROW.w, L.CRATE_ROW.h);
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(cx - 27, top);
  ctx.lineTo(cx + 27, top + L.CRATE_ROW.h);
  ctx.moveTo(cx + 27, top);
  ctx.lineTo(cx - 27, top + L.CRATE_ROW.h);
  ctx.stroke();
}

export function paintPort(ctx, v) {
  // No sun in this shot: the title sits in the sky band where the sun would
  // cover it.
  paintSky(ctx, false);
  paintSea(ctx);
  paintIsland(ctx, 115, 568, 'COPPERLAW REACH');
  paintIsland(ctx, 1100, 575, 'SALTPIRE');
  paintWake(ctx, 230, 713, 0);
  paintBrig(ctx, 230, 705, 14, 0.5);
  txt(ctx, 'BRINE MERIDIAN', 230, 742, data(18), INK.cream);
  paintSloop(ctx, 1080, 85, 0.45);
  txt(ctx, 'CRIMSON SLOOP', 1080, 122, data(18), INK.cream);
  pill(ctx, 965, 132, 190, 36, 'rgba(10, 31, 44, 0.88)', INK.gold);
  txt(ctx, 'ENEMY 4.5 nm', 1060, 156, data(18), INK.cream);
  txt(ctx, 'COPPERLAW REACH', 640, 78, display(44), INK.cream);
  txt(ctx, 'Cheap cacao here — load deep, sell far.', 640, 108, hand(22), INK.gold);
  txt(ctx, `PICK 1 OF 3 — GOLD ${v.gold.toLocaleString('en-US')}`, 640, 145, display(30), INK.gold);
  CARDS.forEach((card, i) => {
    const c = L.cardAt(i);
    panel(ctx, c.x, c.y, c.w, c.h);
    if (v.picked === card.id) {
      ctx.strokeStyle = INK.gold;
      ctx.lineWidth = 4;
      ctx.strokeRect(c.x + 2, c.y + 2, c.w - 4, c.h - 4);
      pill(ctx, c.x + c.w / 2 - 65, c.y - 15, 130, 30, INK.gold, null);
      txt(ctx, '✓ PICKED', c.x + c.w / 2, c.y + 6, data(17, 800), INK.textOnParchment);
    }
    const cx = c.x + c.w / 2;
    txt(ctx, card.name, cx, c.y + 62, display(32), INK.textOnParchment);
    txt(ctx, card.gain, cx, c.y + 100, data(26), INK.danger);
    txt(ctx, card.cost, cx, c.y + 135, data(26), INK.textOnParchment);
    ctx.strokeStyle = 'rgba(28, 38, 32, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(c.x + 40, c.y + 155);
    ctx.lineTo(c.x + c.w - 40, c.y + 155);
    ctx.stroke();
    card.lines.forEach((line, j) => txt(ctx, line, cx, c.y + 192 + j * 32, data(21), INK.textOnParchment));
    txt(ctx, `Press ${card.key} to select · ENTER to buy`, cx, c.y + 322, hand(16), INK.textOnParchmentSoft);
  });
  panel(ctx, 330, 580, 620, 58);
  txt(ctx, 'BALLAST 14° → 20°', 640, 608, display(26), INK.textOnParchment);
  txt(ctx, 'HOLD NOW — CACAO 12 · POWDER 8 · CREW 24', 640, 632, data(19), INK.textOnParchment);
  pill(ctx, L.SAIL_ON.x, L.SAIL_ON.y, L.SAIL_ON.w, L.SAIL_ON.h, INK.gold, null);
  txt(ctx, 'SAIL ON', 640, 694, display(24), INK.textOnParchment);
  paintHint(ctx);
  paintFooter(ctx);
}

export function paintBattle(ctx, v) {
  paintSky(ctx);
  paintSea(ctx);
  for (const isl of L.ISLANDS_BATTLE) paintIsland(ctx, isl.x, isl.y, isl.label);
  paintWake(ctx, L.SHIP_BATTLE.x, L.SHIP_BATTLE.y + 8, v.rudder);
  paintBrig(ctx, L.SHIP_BATTLE.x, L.SHIP_BATTLE.y, v.heel);
  paintMissArc(ctx, L.MUZZLE_BATTLE.x, L.MUZZLE_BATTLE.y, L.BEFORE_END.x, L.BEFORE_END.y);
  paintHitArc(ctx, L.MUZZLE_BATTLE.x, L.MUZZLE_BATTLE.y, L.TARGET.x, L.TARGET.y);
  paintTarget(ctx, L.TARGET.x, L.TARGET.y);
  if (v.fired) paintMuzzle(ctx, L.MUZZLE_BATTLE.x, L.MUZZLE_BATTLE.y);
  pill(ctx, 200, 220, 320, 40, INK.enemyDark, null);
  txt(ctx, 'BEFORE — HEEL 20° · WIDE', 360, 246, data(18), INK.cream);
  pill(ctx, 360, 495, 415, 38, INK.gold, null);
  txt(ctx, 'AFTER DUMP — HEEL 9° · ON TARGET', 567, 520, data(18), INK.textOnParchment);
  ctx.fillStyle = INK.enemyDark;
  ctx.beginPath();
  ctx.roundRect(420, 142, 440, 70, 10);
  ctx.fill();
  txt(ctx, 'DUMP CARGO TO LEVEL GUNS', 640, 172, display(28), INK.cream);
  txt(ctx, 'HEEL 20° → 9° · SPEED 7.8 → 8.4 kn · WIND W 18 kt', 640, 198, data(18), INK.cream);
  paintSloop(ctx, L.SLOOP_BATTLE.x, L.SLOOP_BATTLE.y);
  txt(ctx, 'CRIMSON SLOOP', L.SLOOP_BATTLE.x, 348, data(22), INK.cream);
  paintCompass(ctx, L.COMPASS_BATTLE.x, L.COMPASS_BATTLE.y, L.COMPASS_BATTLE.r, L.COMPASS_BATTLE.deg);
  pill(ctx, 795, 448, 215, 40, 'rgba(10, 31, 44, 0.88)', INK.gold);
  txt(ctx, 'ENEMY HULL 42%', 902, 474, data(18), INK.cream);
  pill(ctx, 830, 540, 140, 40, INK.danger, null);
  txt(ctx, '−29 ×2', 900, 567, data(20), INK.cream);
  paintDamage(ctx, 170, 392, '−69');
  paintDamage(ctx, 700, 372, '−29', '#E85A44', 26);
  txt(ctx, 'BRINE MERIDIAN', 330, 562, data(22), INK.cream);
  for (const cx of L.CRATE_ROW.centers) paintCrate(ctx, cx, L.CRATE_ROW.top);
  txt(ctx, '— 6 CRATES OVERBOARD', L.CRATE_ROW.label.x, L.CRATE_ROW.label.y, data(20), INK.cream);
  pill(ctx, 40, 690, 320, 44, INK.gold, null);
  txt(ctx, 'STRUCK — PRIZE +1,400g', 200, 719, display(20), INK.textOnParchment);
  paintChart(ctx, L.CHART_BATTLE.x, L.CHART_BATTLE.y, L.CHART_BATTLE.w, L.CHART_BATTLE.h);
  chrome(ctx, v);
}

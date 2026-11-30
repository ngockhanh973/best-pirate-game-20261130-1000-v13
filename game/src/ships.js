// The two silhouettes: the player's brig and the crimson sloop. A reader must tell
// them apart at a glance — two square-sailed masts in amber versus one lateen
// triangle split oxblood/scarlet. Both face each other across the water.

import { INK } from './theme.js';

function sailRect(ctx, x, y, w, h) {
  ctx.fillStyle = INK.sailAmber;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = INK.sailShade;
  ctx.fillRect(x, y + h - 12, w, 12);
  ctx.strokeStyle = 'rgba(28, 38, 32, 0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
}

// BRINE MERIDIAN, a brig: two masts, square amber sails, dark hull with gold
// portholes, a small red flag. Bow points right; heel rolls her clockwise.
export function paintBrig(ctx, x, y, heelDeg, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate((heelDeg * Math.PI) / 180);
  ctx.scale(scale, scale);
  ctx.fillStyle = INK.hullWood;
  ctx.beginPath();
  ctx.moveTo(-108, -14);
  ctx.lineTo(-96, 20);
  ctx.lineTo(84, 24);
  ctx.lineTo(112, -2);
  ctx.lineTo(98, -16);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK.gold;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-104, -12);
  ctx.lineTo(100, -14);
  ctx.stroke();
  ctx.fillStyle = INK.gold;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.arc(-78 + i * 32, 8, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = INK.hullWood;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-55, -14);
  ctx.lineTo(-55, -152);
  ctx.moveTo(38, -14);
  ctx.lineTo(38, -132);
  ctx.stroke();
  sailRect(ctx, -96, -142, 82, 62);
  sailRect(ctx, -96, -74, 82, 50);
  sailRect(ctx, 2, -122, 72, 54);
  sailRect(ctx, 2, -62, 72, 42);
  ctx.fillStyle = INK.enemySail;
  ctx.beginPath();
  ctx.moveTo(-55, -152);
  ctx.lineTo(-32, -145);
  ctx.lineTo(-55, -138);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// CRIMSON SLOOP: one lateen triangle, left half oxblood, right half scarlet,
// gold rim, dark hull. Bow points left, toward the brig.
export function paintSloop(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = INK.enemyDark;
  ctx.beginPath();
  ctx.moveTo(0, -150);
  ctx.lineTo(-86, 0);
  ctx.lineTo(0, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = INK.enemySail;
  ctx.beginPath();
  ctx.moveTo(0, -150);
  ctx.lineTo(0, 0);
  ctx.lineTo(86, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK.gold;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, -150);
  ctx.lineTo(-86, 0);
  ctx.lineTo(86, 0);
  ctx.closePath();
  ctx.stroke();
  ctx.strokeStyle = INK.hullWood;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, -8);
  ctx.lineTo(0, -150);
  ctx.stroke();
  ctx.fillStyle = INK.hullWood;
  ctx.beginPath();
  ctx.moveTo(-78, 0);
  ctx.lineTo(78, 0);
  ctx.lineTo(60, 24);
  ctx.lineTo(-60, 24);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK.gold;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-76, 2);
  ctx.lineTo(76, 2);
  ctx.stroke();
  ctx.fillStyle = INK.enemySail;
  ctx.beginPath();
  ctx.moveTo(0, -150);
  ctx.lineTo(20, -143);
  ctx.lineTo(0, -136);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

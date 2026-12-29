/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { WILD_WHITE_BULL_PALETTE, WILD_WHITE_COW_PALETTE } from "../Color_Palette";

export function drawWildWhiteMoosePolygons(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number = 96,
  h: number = 96,
  isBull: boolean = true
) {
  const palette = isBull ? WILD_WHITE_BULL_PALETTE : WILD_WHITE_COW_PALETTE;

  ctx.save();
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 1.25;

  // Torso polygon
  ctx.beginPath();
  ctx.moveTo(x - w * 0.42, y - h * 0.2);
  ctx.lineTo(x + w * 0.42, y - h * 0.2);
  ctx.lineTo(x + w * 0.32, y - h * 0.82);
  ctx.lineTo(x - w * 0.32, y - h * 0.82);
  ctx.closePath();
  ctx.stroke();

  // Head + 10% muzzle wireframe
  ctx.beginPath();
  ctx.moveTo(x - w * 0.22, y - h * 0.82);
  ctx.lineTo(x - w * 0.44, y - h * 0.96);
  ctx.lineTo(x - w * 0.04, y - h * 0.98);
  ctx.closePath();
  ctx.stroke();

  ctx.strokeStyle = palette.muzzleTip;
  ctx.beginPath();
  ctx.arc(x - w * 0.41, y - h * 0.94, Math.max(2, w * 0.04), 0, Math.PI * 2);
  ctx.stroke();

  // Hoof wireframe
  ctx.strokeStyle = palette.hooves;
  ctx.strokeRect(x - w * 0.3, y - h * 0.14, w * 0.14, h * 0.14);
  ctx.strokeRect(x + w * 0.2, y - h * 0.14, w * 0.14, h * 0.14);

  // Bright cream antler wireframe (Bulls only)
  if (isBull) {
    ctx.strokeStyle = WILD_WHITE_BULL_PALETTE.antlers;
    ctx.beginPath();
    ctx.moveTo(x - w * 0.15, y - h * 0.95);
    ctx.lineTo(x - w * 0.45, y - h * 1.16);
    ctx.lineTo(x + w * 0.25, y - h * 1.16);
    ctx.closePath();
    ctx.stroke();
  }

  ctx.restore();
}

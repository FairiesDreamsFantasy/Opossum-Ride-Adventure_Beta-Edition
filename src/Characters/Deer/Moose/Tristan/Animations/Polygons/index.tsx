/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TRISTAN_COLOR_PALETTE } from "../Color_Palette/Pattern_Palette";

export function drawTristanPolygons(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number = 96,
  h: number = 96
) {
  ctx.save();
  ctx.strokeStyle = TRISTAN_COLOR_PALETTE.antlers;
  ctx.lineWidth = 1.3;

  // Torso polygon
  ctx.beginPath();
  ctx.moveTo(x - w * 0.42, y - h * 0.2);
  ctx.lineTo(x + w * 0.42, y - h * 0.2);
  ctx.lineTo(x + w * 0.32, y - h * 0.82);
  ctx.lineTo(x - w * 0.32, y - h * 0.82);
  ctx.closePath();
  ctx.stroke();

  // Head polygon
  ctx.beginPath();
  ctx.moveTo(x - w * 0.22, y - h * 0.82);
  ctx.lineTo(x - w * 0.42, y - h * 1.02);
  ctx.lineTo(x, y - h * 1.02);
  ctx.closePath();
  ctx.stroke();

  // Antler & gold hoof wireframe highlights
  ctx.strokeStyle = TRISTAN_COLOR_PALETTE.hooves;
  ctx.beginPath();
  ctx.moveTo(x - w * 0.15, y - h * 0.95);
  ctx.lineTo(x - w * 0.45, y - h * 1.16);
  ctx.lineTo(x + w * 0.25, y - h * 1.16);
  ctx.closePath();
  ctx.stroke();

  ctx.restore();
}

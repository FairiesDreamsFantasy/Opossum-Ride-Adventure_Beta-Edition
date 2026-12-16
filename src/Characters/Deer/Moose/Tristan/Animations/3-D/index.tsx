/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { drawTristan2D } from "../2-D";
import { TRISTAN_COLOR_PALETTE } from "../Color_Palette/Pattern_Palette";

export function drawTristan3D(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number = 96,
  h: number = 96,
  isMonkeyMounted: boolean = false
) {
  drawTristan2D(ctx, x, y, w, h);

  // Subtle 3-D platinum metallic sheen across flank
  ctx.save();
  ctx.translate(x, y);
  const sheenGrad = ctx.createRadialGradient(-w * 0.12, -h * 0.56, 2, 0, -h * 0.5, w * 0.44);
  sheenGrad.addColorStop(0, "rgba(255, 255, 255, 0.42)");
  sheenGrad.addColorStop(0.65, "rgba(229, 228, 226, 0.12)");
  sheenGrad.addColorStop(1, "rgba(100, 116, 139, 0.18)");
  ctx.fillStyle = sheenGrad;
  ctx.beginPath();
  ctx.ellipse(0, -h * 0.5, w * 0.45, h * 0.35, 0, 0, Math.PI * 2);
  ctx.fill();

  // 3-D Gold hoof highlight rim
  ctx.strokeStyle = TRISTAN_COLOR_PALETTE.hooves;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(-w * 0.3, -h * 0.14, w * 0.135, h * 0.14);

  if (isMonkeyMounted) {
    ctx.strokeStyle = "#8B3A2B";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, -h * 0.52, w * 0.22, h * 0.12, 0, 0, Math.PI);
    ctx.stroke();
  }
  ctx.restore();
}

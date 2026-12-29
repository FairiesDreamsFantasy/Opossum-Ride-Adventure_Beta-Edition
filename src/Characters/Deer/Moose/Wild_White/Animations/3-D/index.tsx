/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { drawWildWhiteMoose2D } from "../2-D";
import { WILD_WHITE_BULL_PALETTE, WILD_WHITE_COW_PALETTE } from "../Color_Palette";
import { getWildWhiteMaliciousMooseById } from "../../General";

export function drawWildWhiteMoose3D(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number = 96,
  h: number = 96,
  isBull: boolean = true,
  variantId?: string
) {
  // Wild oversized scale (~1.25x wild moose presence consistent with drawExtreme3D)
  const scaledW = w * 1.25;
  const scaledH = h * 1.25;

  drawWildWhiteMoose2D(ctx, x, y, scaledW, scaledH, isBull, variantId);

  const variant = getWildWhiteMaliciousMooseById(variantId);
  const varFactor = variant
    ? Math.max(0.96, Math.min(1.06, variant.shoulderHeightM / (isBull ? 2.12 : 1.91)))
    : 1.0;
  const fw = scaledW * varFactor;
  const fh = scaledH * varFactor;
  const palette = isBull ? WILD_WHITE_BULL_PALETTE : WILD_WHITE_COW_PALETTE;

  // 3-D volumetric white-coat highlight & flank depth shading
  ctx.save();
  ctx.translate(x, y);

  const bodyGrad = ctx.createRadialGradient(-fw * 0.14, -fh * 0.56, 2, 0, -fh * 0.5, fw * 0.45);
  bodyGrad.addColorStop(0, "rgba(255, 255, 255, 0.55)");
  bodyGrad.addColorStop(0.68, "rgba(241, 245, 249, 0.14)");
  bodyGrad.addColorStop(1, "rgba(148, 163, 184, 0.28)");
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.ellipse(0, -fh * 0.5, fw * 0.45, fh * 0.35, 0, 0, Math.PI * 2);
  ctx.fill();

  // 3-D rim highlight on hooves (Pink for Cows, Black/Slate-edge for Bulls)
  ctx.strokeStyle = palette.hoofHighlight;
  ctx.lineWidth = 1.1;
  const hoofW = fw * 0.135;
  const hoofH = fh * 0.13;
  ctx.strokeRect(-fw * 0.3 - hoofW * 0.08, -hoofH, hoofW, hoofH);
  ctx.strokeRect(fw * 0.25 - hoofW * 0.08, -hoofH, hoofW, hoofH);

  // Subtle 3-D antler bright-cream sheen on Bulls
  if (isBull) {
    ctx.strokeStyle = WILD_WHITE_BULL_PALETTE.antlerHighlight;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-fw * 0.18, -fh * 0.94);
    ctx.quadraticCurveTo(-fw * 0.38, -fh * 1.1, -fw * 0.31, -fh * 0.97);
    ctx.stroke();
  }

  ctx.restore();
}

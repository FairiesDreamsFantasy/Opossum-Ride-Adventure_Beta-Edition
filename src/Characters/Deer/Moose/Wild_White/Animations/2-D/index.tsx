/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { WILD_WHITE_BULL_PALETTE, WILD_WHITE_COW_PALETTE } from "../Color_Palette";
import { getWildWhiteMaliciousMooseById } from "../../General";

export function drawWildWhiteMoose2D(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number = 96,
  h: number = 96,
  isBull: boolean = true,
  variantId?: string
) {
  const variant = getWildWhiteMaliciousMooseById(variantId);
  const scaleFactor = variant
    ? Math.max(0.96, Math.min(1.06, variant.shoulderHeightM / (isBull ? 2.12 : 1.91)))
    : 1.0;

  const scaleW = w * scaleFactor;
  const scaleH = h * scaleFactor;
  const palette = isBull ? WILD_WHITE_BULL_PALETTE : WILD_WHITE_COW_PALETTE;

  ctx.save();
  ctx.translate(x, y);

  // Hooves: Pink for Cows, Black for Bulls
  ctx.fillStyle = palette.hooves;
  const hoofW = scaleW * 0.135;
  const hoofH = scaleH * 0.13;
  ctx.fillRect(-scaleW * 0.3 - hoofW * 0.08, -hoofH, hoofW, hoofH);
  ctx.fillRect(-scaleW * 0.1 - hoofW * 0.08, -hoofH, hoofW, hoofH);
  ctx.fillRect(scaleW * 0.1 - hoofW * 0.08, -hoofH, hoofW, hoofH);
  ctx.fillRect(scaleW * 0.25 - hoofW * 0.08, -hoofH, hoofW, hoofH);

  // White Legs (shaded slightly for depth against light backgrounds)
  ctx.fillStyle = palette.furShade;
  ctx.fillRect(-scaleW * 0.3, -scaleH * 0.3, scaleW * 0.12, scaleH * 0.18);
  ctx.fillRect(-scaleW * 0.1, -scaleH * 0.3, scaleW * 0.12, scaleH * 0.18);
  ctx.fillRect(scaleW * 0.1, -scaleH * 0.3, scaleW * 0.12, scaleH * 0.18);
  ctx.fillRect(scaleW * 0.25, -scaleH * 0.3, scaleW * 0.12, scaleH * 0.18);

  // White Torso / Body
  ctx.fillStyle = palette.fur;
  ctx.strokeStyle = "#CBD5E1";
  ctx.lineWidth = Math.max(0.8, scaleW * 0.01);
  ctx.beginPath();
  ctx.ellipse(0, -scaleH * 0.5, scaleW * 0.45, scaleH * 0.35, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // White Neck & Head
  ctx.fillStyle = palette.fur;
  ctx.beginPath();
  ctx.moveTo(-scaleW * 0.1, -scaleH * 0.6);
  ctx.lineTo(-scaleW * 0.35, -scaleH * 0.85);
  ctx.lineTo(-scaleW * 0.15, -scaleH * 0.9);
  ctx.lineTo(0, -scaleH * 0.65);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // White Snout base
  ctx.fillStyle = palette.muzzleBase;
  ctx.beginPath();
  ctx.ellipse(-scaleW * 0.3, -scaleH * 0.82, scaleW * 0.15, scaleH * 0.1, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // 10% Muzzle Tip from tip of snout:
  // Pink ONLY on Cows; Brown on Bulls
  ctx.fillStyle = palette.muzzleTip;
  ctx.beginPath();
  ctx.ellipse(-scaleW * 0.39, -scaleH * 0.835, scaleW * 0.036, scaleH * 0.035, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // Nostrils
  ctx.fillStyle = palette.nostrils;
  ctx.beginPath();
  ctx.arc(-scaleW * 0.36, -scaleH * 0.82, Math.max(1.3, scaleW * 0.014), 0, Math.PI * 2);
  ctx.fill();

  // White Ears
  ctx.fillStyle = palette.fur;
  ctx.beginPath();
  ctx.ellipse(-scaleW * 0.12, -scaleH * 0.92, scaleW * 0.08, scaleH * 0.04, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Bright Cream Antlers (strictly on Bulls only; Cows have no antlers)
  if (isBull) {
    ctx.fillStyle = WILD_WHITE_BULL_PALETTE.antlers;
    ctx.strokeStyle = WILD_WHITE_BULL_PALETTE.antlerOutline;
    ctx.lineWidth = Math.max(1.0, scaleW * 0.014);

    ctx.beginPath();
    ctx.moveTo(-scaleW * 0.15, -scaleH * 0.9);
    ctx.quadraticCurveTo(-scaleW * 0.45, -scaleH * 1.15, -scaleW * 0.35, -scaleH * 0.95);
    ctx.quadraticCurveTo(-scaleW * 0.25, -scaleH * 1.05, -scaleW * 0.15, -scaleH * 0.9);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-scaleW * 0.05, -scaleH * 0.9);
    ctx.quadraticCurveTo(scaleW * 0.25, -scaleH * 1.15, scaleW * 0.15, -scaleH * 0.95);
    ctx.quadraticCurveTo(scaleW * 0.05, -scaleH * 1.05, -scaleW * 0.05, -scaleH * 0.9);
    ctx.fill();
    ctx.stroke();
  }

  // Intense malicious eyes
  ctx.fillStyle = palette.eyes;
  ctx.beginPath();
  ctx.arc(-scaleW * 0.22, -scaleH * 0.87, Math.max(2.2, scaleW * 0.028), 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = palette.eyeGlint;
  ctx.beginPath();
  ctx.arc(-scaleW * 0.228, -scaleH * 0.878, Math.max(0.9, scaleW * 0.01), 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

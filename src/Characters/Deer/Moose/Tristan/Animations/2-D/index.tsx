/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TRISTAN_COLOR_PALETTE } from "../Color_Palette/Pattern_Palette";

export function drawTristan2D(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number = 96,
  h: number = 96
) {
  ctx.save();
  ctx.translate(x, y);

  // Oversized 7-foot yearling bull scale
  const scaleH = h;
  const scaleW = w;

  // Gold Hooves
  ctx.fillStyle = TRISTAN_COLOR_PALETTE.hooves;
  const hoofW = scaleW * 0.135;
  const hoofH = scaleH * 0.14;
  ctx.fillRect(-scaleW * 0.3 - hoofW * 0.08, -hoofH, hoofW, hoofH);
  ctx.fillRect(-scaleW * 0.1 - hoofW * 0.08, -hoofH, hoofW, hoofH);
  ctx.fillRect(scaleW * 0.1 - hoofW * 0.08, -hoofH, hoofW, hoofH);
  ctx.fillRect(scaleW * 0.25 - hoofW * 0.08, -hoofH, hoofW, hoofH);

  // Platinum Legs
  ctx.fillStyle = TRISTAN_COLOR_PALETTE.furShade;
  ctx.fillRect(-scaleW * 0.3, -scaleH * 0.3, scaleW * 0.12, scaleH * 0.18);
  ctx.fillRect(-scaleW * 0.1, -scaleH * 0.3, scaleW * 0.12, scaleH * 0.18);
  ctx.fillRect(scaleW * 0.1, -scaleH * 0.3, scaleW * 0.12, scaleH * 0.18);
  ctx.fillRect(scaleW * 0.25, -scaleH * 0.3, scaleW * 0.12, scaleH * 0.18);

  // Torso / Body (Platinum Fur)
  ctx.fillStyle = TRISTAN_COLOR_PALETTE.fur;
  ctx.beginPath();
  ctx.ellipse(0, -scaleH * 0.5, scaleW * 0.45, scaleH * 0.35, 0, 0, Math.PI * 2);
  ctx.fill();

  // Yearling bull neck hackles
  ctx.fillStyle = TRISTAN_COLOR_PALETTE.hackles;
  ctx.beginPath();
  ctx.moveTo(-scaleW * 0.05, -scaleH * 0.65);
  ctx.lineTo(-scaleW * 0.24, -scaleH * 0.87);
  ctx.lineTo(-scaleW * 0.12, -scaleH * 0.82);
  ctx.lineTo(scaleW * 0.04, -scaleH * 0.62);
  ctx.closePath();
  ctx.fill();

  // Neck & Head (Platinum)
  ctx.fillStyle = TRISTAN_COLOR_PALETTE.fur;
  ctx.beginPath();
  ctx.moveTo(-scaleW * 0.1, -scaleH * 0.6);
  ctx.lineTo(-scaleW * 0.35, -scaleH * 0.85);
  ctx.lineTo(-scaleW * 0.15, -scaleH * 0.9);
  ctx.lineTo(0, -scaleH * 0.65);
  ctx.closePath();
  ctx.fill();

  // Snout (Platinum base)
  ctx.fillStyle = TRISTAN_COLOR_PALETTE.furShade;
  ctx.beginPath();
  ctx.ellipse(-scaleW * 0.3, -scaleH * 0.82, scaleW * 0.15, scaleH * 0.1, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // Reddish-brown muzzle tip (10% from tip of muzzle)
  ctx.fillStyle = TRISTAN_COLOR_PALETTE.muzzleTip;
  ctx.beginPath();
  ctx.ellipse(-scaleW * 0.39, -scaleH * 0.835, scaleW * 0.036, scaleH * 0.035, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // Nostrils
  ctx.fillStyle = TRISTAN_COLOR_PALETTE.nostrils;
  ctx.beginPath();
  ctx.arc(-scaleW * 0.36, -scaleH * 0.82, Math.max(1.4, scaleW * 0.014), 0, Math.PI * 2);
  ctx.fill();

  // Ears (Platinum)
  ctx.fillStyle = TRISTAN_COLOR_PALETTE.fur;
  ctx.beginPath();
  ctx.ellipse(-scaleW * 0.12, -scaleH * 0.92, scaleW * 0.085, scaleH * 0.042, -0.5, 0, Math.PI * 2);
  ctx.fill();

  // Gray Antlers (Oversized Yearling Bull Rack)
  ctx.fillStyle = TRISTAN_COLOR_PALETTE.antlers;
  ctx.strokeStyle = TRISTAN_COLOR_PALETTE.antlerOutline;
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  ctx.moveTo(-scaleW * 0.15, -scaleH * 0.9);
  ctx.quadraticCurveTo(-scaleW * 0.44, -scaleH * 1.14, -scaleW * 0.34, -scaleH * 0.95);
  ctx.quadraticCurveTo(-scaleW * 0.24, -scaleH * 1.04, -scaleW * 0.15, -scaleH * 0.9);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-scaleW * 0.05, -scaleH * 0.9);
  ctx.quadraticCurveTo(scaleW * 0.24, -scaleH * 1.14, scaleW * 0.14, -scaleH * 0.95);
  ctx.quadraticCurveTo(scaleW * 0.04, -scaleH * 1.04, -scaleW * 0.05, -scaleH * 0.9);
  ctx.fill();
  ctx.stroke();

  // Green Eyes
  ctx.fillStyle = TRISTAN_COLOR_PALETTE.eyes;
  ctx.beginPath();
  ctx.arc(-scaleW * 0.22, -scaleH * 0.87, 3.0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(-scaleW * 0.23, -scaleH * 0.88, 1.0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

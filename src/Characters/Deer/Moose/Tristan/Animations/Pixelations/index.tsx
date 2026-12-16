/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TRISTAN_COLOR_PALETTE } from "../Color_Palette/Pattern_Palette";

export function drawTristanPixelations(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number = 96,
  h: number = 96
) {
  ctx.save();
  const pixelSize = Math.max(3, Math.floor(w / 20));
  ctx.fillStyle = TRISTAN_COLOR_PALETTE.fur;

  for (let r = -6; r <= 2; r++) {
    for (let c = -5; c <= 5; c++) {
      if (Math.abs(r) + Math.abs(c) < 9) {
        ctx.fillRect(x + c * pixelSize, y + r * pixelSize - h * 0.4, pixelSize - 1, pixelSize - 1);
      }
    }
  }

  // Gray antler pixel blocks
  ctx.fillStyle = TRISTAN_COLOR_PALETTE.antlers;
  ctx.fillRect(x - 6 * pixelSize, y - 9 * pixelSize - h * 0.4, pixelSize * 2, pixelSize);
  ctx.fillRect(x + 4 * pixelSize, y - 9 * pixelSize - h * 0.4, pixelSize * 2, pixelSize);

  // Reddish-brown 10% muzzle tip block & gold hoof blocks
  ctx.fillStyle = TRISTAN_COLOR_PALETTE.muzzleTip;
  ctx.fillRect(x - 7 * pixelSize, y - 5 * pixelSize - h * 0.4, pixelSize, pixelSize);

  ctx.fillStyle = TRISTAN_COLOR_PALETTE.hooves;
  ctx.fillRect(x - 4 * pixelSize, y + 3 * pixelSize - h * 0.4, pixelSize, pixelSize);
  ctx.fillRect(x + 3 * pixelSize, y + 3 * pixelSize - h * 0.4, pixelSize, pixelSize);
  ctx.restore();
}

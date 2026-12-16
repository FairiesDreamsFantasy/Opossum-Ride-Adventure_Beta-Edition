/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { OpossumCharacter } from "../../../types";
import { buildResolvedAIOpossumPalette, resolveOpossumColorHex } from "./ColorPalette";
import { getBiometricMinimumsForSex } from "./Biometrics";

/**
 * AIGeneratedOpossum Drawing Engine
 * Responsible for rendering AI-synthesized opossums using canvas primitives,
 * clamped morphological proportions, and full chromatic fidelity.
 */
export const drawAI3D = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  char: OpossumCharacter
) => {
  const aiData = char.aiData;
  const palette = aiData
    ? buildResolvedAIOpossumPalette(aiData)
    : {
        coatHex: resolveOpossumColorHex(char.color),
        eyeHex: resolveOpossumColorHex(char.eyeColor),
        noseHex: resolveOpossumColorHex(char.noseColor),
        earHex: resolveOpossumColorHex(char.earColor),
        innerEarHex: resolveOpossumColorHex(char.innerEarColor),
        tailHex: resolveOpossumColorHex(char.tailColor)
      };

  const sex = char.sex === "Jack" || aiData?.sex === "Jack" ? "Jack" : "Jill";
  const mins = getBiometricMinimumsForSex(sex);
  const effectiveShoulder = Math.max(
    mins.minShoulderHeightInches,
    typeof aiData?.shoulderHeightInches === "number" ? aiData.shoulderHeightInches : mins.minShoulderHeightInches
  );
  const proportionScale = Math.max(0.82, Math.min(1.22, effectiveShoulder / 64));
  const renderW = width * proportionScale;
  const renderH = height * proportionScale;

  const furryFaceRatio = Math.max(
    0,
    Math.min(1, (typeof aiData?.furryFacePercent === "number" ? aiData.furryFacePercent : 80) / 100)
  );
  const faceHex =
    aiData?.faceType === "Non-Furry" || furryFaceRatio < 0.25
      ? (aiData?.skinTone === "Dark" ? "#4b5563" : "#f3d8c7")
      : `rgba(248, 250, 252, ${0.45 + furryFaceRatio * 0.5})`;

  const earRadius =
    aiData?.earSize === "Large" ? renderW / 7 : aiData?.earSize === "Small" ? renderW / 12 : renderW / 9.5;
  const snoutRatio = aiData?.snoutLength === "Long" ? 1.12 : aiData?.snoutLength === "Short" ? 0.9 : 1.0;

  ctx.save();
  ctx.translate(x, y);

  // Tail
  ctx.strokeStyle = palette.tailHex;
  ctx.lineWidth = Math.max(3, renderW * 0.09);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, renderH * 0.35);
  ctx.quadraticCurveTo(renderW * 0.25, renderH * 0.62, renderW * 0.45, renderH * 0.45);
  ctx.stroke();

  // Body
  ctx.fillStyle = palette.coatHex;
  ctx.beginPath();
  ctx.ellipse(0, 0, renderW / 2, renderH / 2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Outer Ears
  ctx.fillStyle = palette.earHex;
  ctx.beginPath();
  ctx.arc(-renderW * 0.26, -renderH * 0.48, earRadius, 0, Math.PI * 2);
  ctx.arc(renderW * 0.26, -renderH * 0.48, earRadius, 0, Math.PI * 2);
  ctx.fill();

  // Inner Ears
  ctx.fillStyle = palette.innerEarHex;
  ctx.beginPath();
  ctx.arc(-renderW * 0.26, -renderH * 0.48, earRadius * 0.55, 0, Math.PI * 2);
  ctx.arc(renderW * 0.26, -renderH * 0.48, earRadius * 0.55, 0, Math.PI * 2);
  ctx.fill();

  // Head / Face Base
  ctx.fillStyle = palette.coatHex;
  ctx.beginPath();
  ctx.ellipse(0, -renderH / 3, renderW / 3, (renderH / 4) * snoutRatio, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = faceHex;
  ctx.beginPath();
  ctx.ellipse(0, -renderH / 3, (renderW / 3) * 0.9, (renderH / 4) * 0.88 * snoutRatio, 0, 0, Math.PI * 2);
  ctx.fill();

  // Optional Free-Tier Jack Multi-colored Ribbon
  if (aiData?.neckRibbonColor === "Multi-colored") {
    const grad = ctx.createLinearGradient(-renderW / 4, -renderH / 6, renderW / 4, -renderH / 6);
    grad.addColorStop(0, "#ef4444");
    grad.addColorStop(0.35, "#facc15");
    grad.addColorStop(0.7, "#22c55e");
    grad.addColorStop(1, "#3b82f6");
    ctx.strokeStyle = grad;
    ctx.lineWidth = Math.max(3, renderH * 0.06);
    ctx.beginPath();
    ctx.moveTo(-renderW * 0.24, -renderH * 0.16);
    ctx.lineTo(renderW * 0.24, -renderH * 0.16);
    ctx.stroke();
  }

  // Optional Eyebrows
  if (aiData?.eyebrows && aiData.eyebrows !== "None") {
    ctx.strokeStyle = palette.coatHex;
    ctx.lineWidth = aiData.eyebrows === "Bushy" ? 3.2 : 1.8;
    ctx.beginPath();
    ctx.moveTo(-renderW / 6, -renderH / 2.55);
    ctx.lineTo(-renderW / 12, -renderH / 2.65);
    ctx.moveTo(renderW / 12, -renderH / 2.65);
    ctx.lineTo(renderW / 6, -renderH / 2.55);
    ctx.stroke();
  }

  // Eyes
  ctx.fillStyle = palette.eyeHex;
  ctx.beginPath();
  ctx.arc(-renderW / 8, -renderH / 3, 3.2, 0, Math.PI * 2);
  ctx.arc(renderW / 8, -renderH / 3, 3.2, 0, Math.PI * 2);
  ctx.fill();

  // Nose
  ctx.fillStyle = palette.noseHex;
  ctx.beginPath();
  ctx.arc(0, -renderH / 4, 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
};

export const drawAI2D = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  char: OpossumCharacter
) => {
  const aiData = char.aiData;
  const bodyHex = resolveOpossumColorHex(char.color, aiData?.colorHex);
  const noseHex = resolveOpossumColorHex(char.noseColor, aiData?.noseColorHex);
  const tailHex = resolveOpossumColorHex(char.tailColor, aiData?.tailColorHex);

  const sex = char.sex === "Jack" || aiData?.sex === "Jack" ? "Jack" : "Jill";
  const mins = getBiometricMinimumsForSex(sex);
  const lengthInches = Math.max(mins.minBodyLengthInches, char.length || mins.minBodyLengthInches);
  const scaleFactor = Math.max(0.8, Math.min(1.25, lengthInches / 90));

  ctx.save();
  ctx.translate(x, y);

  // Tail
  ctx.strokeStyle = tailHex;
  ctx.lineWidth = 3 * scaleFactor;
  ctx.beginPath();
  ctx.moveTo(0, 12 * scaleFactor);
  ctx.lineTo(0, 26 * scaleFactor);
  ctx.stroke();

  // Body (Top-down oval)
  ctx.fillStyle = bodyHex;
  ctx.beginPath();
  ctx.ellipse(0, 0, 13 * scaleFactor, 17 * scaleFactor, 0, 0, Math.PI * 2);
  ctx.fill();

  // Snout / Nose
  ctx.fillStyle = aiData?.faceType === "Non-Furry" ? "#e5d0c0" : "#f1f5f9";
  ctx.beginPath();
  ctx.arc(0, -11 * scaleFactor, 7 * scaleFactor, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = noseHex;
  ctx.beginPath();
  ctx.arc(0, -16 * scaleFactor, 3 * scaleFactor, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
};

export const AIGeneratedOpossum = {
  draw3D: drawAI3D,
  draw2D: drawAI2D
};

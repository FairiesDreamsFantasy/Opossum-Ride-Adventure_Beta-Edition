/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Flattened single-file module for src/Characters/Opossums/Ivan_Opossum
 * Consolidated losslessly from 7 source files.
 */


import { OpossumCharacter, OpossumId } from "../../../types";

// ============================================================================
// Module: Animations/index.ts
// ============================================================================

export const IvanOpossumAnimations = {
  gallopRate: 1.25,
  earTwitchIntervalMs: 3000,
  tailSwayAngleDeg: 12
};

/**
 * Renders Ivan Opossum's 2-D Blueprint model on Canvas (Pink coat with 48 vertical brown stripes)
 */
export function drawIvan2D(
  ctx: CanvasRenderingContext2D,
  plX: number,
  plY: number,
  _character?: OpossumCharacter
) {
  ctx.save();
  // Pink base body scaled for compact Jack (28 in width)
  ctx.fillStyle = "#FFC0CB";
  ctx.beginPath();
  ctx.ellipse(plX, plY, 13, 21, 0, 0, Math.PI * 2);
  ctx.fill();

  // Subtle vertical brown stripe markings visible in 2D blueprint
  ctx.strokeStyle = "#5C3D2E";
  ctx.lineWidth = 0.7;
  for (let i = -8; i <= 8; i += 2) {
    ctx.beginPath();
    ctx.moveTo(plX + i, plY - 14);
    ctx.lineTo(plX + i, plY + 14);
    ctx.stroke();
  }

  // Red nose tip
  ctx.fillStyle = "#EF4444";
  ctx.beginPath();
  ctx.arc(plX, plY - 21, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Renders Ivan Opossum's 3-D Perspective Model on Canvas
 */
export function drawIvan3D(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  _width: number,
  _height: number,
  _character?: OpossumCharacter
) {
  ctx.save();
  const pWidth = 28; // Ivan body width: 28 inches

  // Red Tail
  ctx.strokeStyle = "#DC2626";
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(px, py + 11);
  ctx.bezierCurveTo(px - 18, py + 26, px - 30, py + 8, px - 38, py + 20);
  ctx.stroke();

  // Natural Paws (Match natural opossum)
  ctx.fillStyle = "#D2B48C";
  ctx.beginPath();
  ctx.arc(px - 12, py + 18, 4.5, 0, Math.PI * 2);
  ctx.arc(px + 12, py + 18, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Torso (Pink base coat)
  ctx.fillStyle = "#FFC0CB";
  ctx.beginPath();
  ctx.ellipse(px, py, pWidth * 0.68, 19, 0, 0, Math.PI * 2);
  ctx.fill();

  // 48 Vertical Brown Stripes clipped to torso ellipse
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(px, py, pWidth * 0.68, 19, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.strokeStyle = "#5C3D2E";
  ctx.lineWidth = 0.65;
  const rx = pWidth * 0.68;
  for (let i = 0; i < 48; i++) {
    const sx = px - rx + (i + 0.5) * ((rx * 2) / 48);
    ctx.beginPath();
    ctx.moveTo(sx, py - 20);
    ctx.lineTo(sx, py + 20);
    ctx.stroke();
  }
  ctx.restore();

  // Ears: Black outer, Dark-brown inner (Standard for real opossums)
  ctx.fillStyle = "#121212";
  ctx.beginPath();
  ctx.arc(px - 12, py - 15, 7.5, 0, Math.PI * 2);
  ctx.arc(px + 12, py - 15, 7.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#3E2723";
  ctx.beginPath();
  ctx.arc(px - 12, py - 15, 4.8, 0, Math.PI * 2);
  ctx.arc(px + 12, py - 15, 4.8, 0, Math.PI * 2);
  ctx.fill();

  // 100% Furry Face Head (Standard real-opossum posture, Peach-Pink tone)
  ctx.fillStyle = "#FFD1DC";
  ctx.beginPath();
  ctx.ellipse(px, py - 12, pWidth * 0.45, 13, 0, 0, Math.PI * 2);
  ctx.fill();

  // Brown Eyes
  ctx.fillStyle = "#795548";
  ctx.beginPath();
  ctx.arc(px - 6.5, py - 14, 2.8, 0, Math.PI * 2);
  ctx.arc(px + 6.5, py - 14, 2.8, 0, Math.PI * 2);
  ctx.fill();

  // Red Nose
  ctx.fillStyle = "#EF4444";
  ctx.beginPath();
  ctx.arc(px, py - 17, 4.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Draws Ivan Opossum's vector polygon wireframe on Canvas
 */
export function drawIvanPolygons(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  pWidth: number = 28
) {
  ctx.save();
  ctx.strokeStyle = "#FFC0CB";
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  ctx.ellipse(px, py, pWidth * 0.68, 19, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(px, py - 12, pWidth * 0.45, 13, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "#EF4444";
  ctx.beginPath();
  ctx.moveTo(px - 2, py - 15);
  ctx.lineTo(px, py - 18);
  ctx.lineTo(px + 2, py - 15);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

// ============================================================================
// Module: Description/Dimensions/index.tsx
// ============================================================================

export const IVAN_OPOSSUM_DIMENSIONS = {
  shoulderHeight: {
    feet: 3,
    inches: 2.5,
    totalInches: 38.5,
    formatted: "3 feet and 2.5 inches"
  },
  bodyLength: {
    feet: 5,
    inches: 0,
    totalInches: 60,
    formatted: "5 feet (scaled for this compact opossum)"
  },
  bodyWidth: {
    inches: 28,
    formatted: "28 inches"
  },
  maxRiderHeight: {
    feet: 4,
    inches: 4.44,
    totalInches: 52.44,
    formatted: "4 feet and 4.44 inches"
  }
};

// ============================================================================
// Module: Description/index.ts
// ============================================================================

export const IVAN_OPOSSUM_DESCRIPTION = 
  "Ivan Opossum is a compact Jack opossum part of the Opossum passel (Passel/Opossum/Ivan). " +
  "He stands at a shoulder height of 3 feet and 2.5 inches with a striking pink coat featuring 48 vertical brown stripes. " +
  "Ivan is the brother of Isaac Opossum and a brother-in-law to Melissa, Ashley, Wanda, and Sandra Opossum. " +
  "A former US military veteran, Ivan now works dedicatedly as a poacher hunter, tracking down illegal poachers to protect wildlife.";

export const parts = {
  coat: "Pink base with 48 vertical brown stripes",
  skinColor: "Peach",
  tailColor: "Red",
  outerEarColor: "Black",
  innerEarColor: "Dark-brown",
  noseColor: "Red",
  eyeColor: "Brown",
  pawColor: "Match natural opossum",
  furryFace: "True"
};

// ============================================================================
// Module: General/index.tsx
// ============================================================================

export const IvanOpossumGeneral = {
  id: "ivan_opossum",
  name: "Ivan Opossum",
  passel: "Passel/Opossum/Ivan",
  sex: "Jack",
  gender: "Male",
  compact: true,
  isCrafted: true,
  shoulderHeight: "3 feet and 2.5 inches",
  shoulderHeightInches: 38.5,
  maxRiderHeightInches: 52.44, // 4 feet 4.44 inches limit standard
  coat: "Pink base with 48 vertical brown stripes",
  furryFace: true,
  headOrientation: "Standard for real opossums",
  earOrientation: "Standard for real opossums",
  voice: "Realistic opossum bark",
  religion: "Hinduism",
  ethnicity: "White",
  occupation: "Former US military veteran & active poacher hunter",
  relationships: "Brother of Isaac Opossum; in-law of Melissa, Ashley, Wanda, and Sandra Opossum"
};

// ============================================================================
// Module: profile.ts
// ============================================================================

export const IvanOpossumProfile = {
  name: "Ivan Opossum",
  type: "Opossum",
  passel: "Opossum",
  compact: true,
  isCrafted: true,
  gender: "Male" as const,
  sex: "Jack",
  shoulderHeight: "3 feet and 2.5 inches",
  shoulderHeightInches: 38.5,
  bodyLength: "5 feet",
  bodyLengthInches: 60.0,
  bodyWidthInches: 28.0,
  headWidthInches: 26.0,
  headHeightInches: 25.0,
  headOrientation: "Standard for real opossums",
  color: {
    base: "Pink with 48 vertical brown stripes",
    hex: "#FFC0CB"
  },
  skinColor: "Peach",
  skinHex: "#FFDAB9",
  furryFace: {
    isFurry: true,
    percentage: 100
  },
  noseColor: "Red",
  noseHex: "#EF4444",
  tail: {
    color: "Red",
    hex: "#DC2626",
    length: "Scaled for this opossum"
  },
  eyeColor: "Brown",
  eyeHex: "#795548",
  earColor: {
    outer: "Black",
    outerHex: "#121212",
    inner: "Dark-brown",
    innerHex: "#3E2723"
  },
  earOrientation: "Standard for real opossums",
  earLength: "Standard",
  pawColor: "Match natural opossum",
  pawHex: "#D2B48C",
  pawPadColor: "Peach",
  pawPadHex: "#FFDAB9",
  accessories: "None",
  religion: "Hinduism",
  ethnicity: "White",
  babylonFree: true,
  likes: [
    "Poacher hunting",
    "Tracking",
    "US Military service memories",
    "Brother Isaac",
    "Passel family",
    "Wildlife conservation"
  ]
};

// ============================================================================
// Module: Sounds/index.ts
// ============================================================================

export function playIvanOpossumBark(ctx: AudioContext, isRetro: boolean, dest: AudioNode): void {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = isRetro ? "square" : "sawtooth";
  osc.frequency.setValueAtTime(260, now);
  osc.frequency.exponentialRampToValueAtTime(140, now + 0.18);

  gain.gain.setValueAtTime(0.35, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

  osc.connect(gain);
  gain.connect(dest);

  osc.start(now);
  osc.stop(now + 0.2);
}

export const IvanOpossumSounds = {
  playBark: playIvanOpossumBark
};

// ============================================================================
// Module: index.ts
// ============================================================================

export const IvanOpossum: OpossumCharacter = {
  id: OpossumId.IVAN_OPOSSUM,
  name: "Ivan Opossum",
  width: 28,
  length: 60,
  headWidth: 26,
  headHeight: 25,
  shoulderHeight: "3 feet and 2.5 inches",
  color: "Pink (48 Brown Stripes)",
  eyeColor: "Brown",
  noseColor: "Red",
  tailColor: "Red",
  innerEarColor: "Dark-brown",
  gender: "Male",
  sex: "Jack",
  headOrientation: "Standard for real opossums",
  description: IVAN_OPOSSUM_DESCRIPTION,
  playChatter: playIvanOpossumBark
};

export const Ivan = {
  ...IvanOpossumProfile,
  description: IVAN_OPOSSUM_DESCRIPTION,
  dimensions: IVAN_OPOSSUM_DIMENSIONS,
  general: IvanOpossumGeneral,
  parts,
  sounds: IvanOpossumSounds,
  character: IvanOpossum
};

export default IvanOpossum;

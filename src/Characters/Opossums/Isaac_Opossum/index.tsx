/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Flattened single-file module for src/Characters/Opossums/Isaac_Opossum
 * Consolidated losslessly from 7 source files.
 */


import { OpossumCharacter, OpossumId } from "../../../types";

// ============================================================================
// Module: Animations/index.ts
// ============================================================================

export const IsaacOpossumAnimations = {
  gallopRate: 1.22,
  earTwitchIntervalMs: 3200,
  tailSwayAngleDeg: 11
};

/**
 * Renders Isaac Opossum's 2-D Blueprint model on Canvas (Light-Gray coat with 8 dark-brown stripes)
 */
export function drawIsaac2D(
  ctx: CanvasRenderingContext2D,
  plX: number,
  plY: number,
  _character?: OpossumCharacter
) {
  ctx.save();
  // Light-Gray base body scaled for compact Jack (27.5 in width)
  ctx.fillStyle = "#D1D5DB";
  ctx.beginPath();
  ctx.ellipse(plX, plY, 12.5, 20.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // 8 evenly spaced dark-brown stripes of even thickness
  ctx.strokeStyle = "#3E2723";
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 8; i++) {
    const sx = plX - 9 + i * (18 / 7);
    ctx.beginPath();
    ctx.moveTo(sx, plY - 13);
    ctx.lineTo(sx, plY + 13);
    ctx.stroke();
  }

  // Pinkish-red nose tip
  ctx.fillStyle = "#EF4444";
  ctx.beginPath();
  ctx.arc(plX, plY - 20.5, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Renders Isaac Opossum's 3-D Perspective Model on Canvas
 */
export function drawIsaac3D(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  _width: number,
  _height: number,
  _character?: OpossumCharacter
) {
  ctx.save();
  const pWidth = 27.5; // Isaac body width: 27.5 inches

  // Natural Pink Tail
  ctx.strokeStyle = "#FFC0CB";
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(px, py + 11);
  ctx.bezierCurveTo(px - 17, py + 25, px - 29, py + 8, px - 36, py + 19);
  ctx.stroke();

  // Natural Paws
  ctx.fillStyle = "#C4A482";
  ctx.beginPath();
  ctx.arc(px - 11.5, py + 17.5, 4.5, 0, Math.PI * 2);
  ctx.arc(px + 11.5, py + 17.5, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Torso (Light-Gray base coat)
  ctx.fillStyle = "#D1D5DB";
  ctx.beginPath();
  ctx.ellipse(px, py, pWidth * 0.68, 18.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // 8 Evenly Spaced Dark-Brown Stripes of Even Thickness clipped to torso
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(px, py, pWidth * 0.68, 18.5, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.strokeStyle = "#3E2723";
  ctx.lineWidth = 2.0;
  const rx = pWidth * 0.68;
  for (let i = 0; i < 8; i++) {
    const sx = px - rx * 0.85 + i * ((rx * 1.7) / 7);
    ctx.beginPath();
    ctx.moveTo(sx, py - 19);
    ctx.lineTo(sx, py + 19);
    ctx.stroke();
  }
  ctx.restore();

  // Ears: Natural real opossum dark outer with natural pink inner
  ctx.fillStyle = "#1A1A1A";
  ctx.beginPath();
  ctx.arc(px - 11.5, py - 14.5, 7.2, 0, Math.PI * 2);
  ctx.arc(px + 11.5, py - 14.5, 7.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#FFB6C1";
  ctx.beginPath();
  ctx.arc(px - 11.5, py - 14.5, 4.6, 0, Math.PI * 2);
  ctx.arc(px + 11.5, py - 14.5, 4.6, 0, Math.PI * 2);
  ctx.fill();

  // 100% Furry Face Head (Standard real-opossum posture)
  ctx.fillStyle = "#E5E7EB";
  ctx.beginPath();
  ctx.ellipse(px, py - 11.5, pWidth * 0.45, 12.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Dark-brown Eyes
  ctx.fillStyle = "#4A3728";
  ctx.beginPath();
  ctx.arc(px - 6.2, py - 13.5, 2.8, 0, Math.PI * 2);
  ctx.arc(px + 6.2, py - 13.5, 2.8, 0, Math.PI * 2);
  ctx.fill();

  // Pinkish-red Nose
  ctx.fillStyle = "#EF4444";
  ctx.beginPath();
  ctx.arc(px, py - 16.5, 4.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Draws Isaac Opossum's vector polygon wireframe on Canvas
 */
export function drawIsaacPolygons(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  pWidth: number = 27.5
) {
  ctx.save();
  ctx.strokeStyle = "#D1D5DB";
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  ctx.ellipse(px, py, pWidth * 0.68, 18.5, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(px, py - 11.5, pWidth * 0.45, 12.5, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "#EF4444";
  ctx.beginPath();
  ctx.moveTo(px - 2, py - 14.5);
  ctx.lineTo(px, py - 17.5);
  ctx.lineTo(px + 2, py - 14.5);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

// ============================================================================
// Module: Description/Dimensions/index.tsx
// ============================================================================

export const ISAAC_OPOSSUM_DIMENSIONS = {
  shoulderHeight: {
    feet: 3,
    inches: 1.5,
    totalInches: 37.5,
    formatted: "3 feet and 1.5 inches"
  },
  bodyLength: {
    feet: 4,
    inches: 10,
    totalInches: 58,
    formatted: "4 feet and 10 inches (scaled for this compact opossum)"
  },
  bodyWidth: {
    inches: 27.5,
    formatted: "27.5 inches"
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

export const ISAAC_OPOSSUM_DESCRIPTION = 
  "Isaac Opossum is a compact Jack opossum part of the Opossum passel (Passel/Opossum/Isaac). " +
  "He stands at a shoulder height of 3 feet and 1.5 inches with a Light-Gray coat featuring 8 evenly spaced dark-brown stripes of even thickness. " +
  "Isaac is the brother of Ivan Opossum and a brother-in-law to Melissa, Ashley, Wanda, and Sandra Opossum. " +
  "A former US military veteran, Isaac now works alongside Ivan as a poacher hunter, tracking down poachers to safeguard natural habitats.";

export const parts = {
  coat: "Light-Gray base with 8 evenly spaced dark-brown stripes of even thickness",
  skinColor: "Natural as a real opossum",
  tailColor: "Natural for real opossum",
  outerEarColor: "Natural for real opossum",
  innerEarColor: "Natural for real opossum",
  noseColor: "Natural for real opossum",
  eyeColor: "Dark-brown",
  pawColor: "Natural for opossums (including pads)",
  furryFace: "True"
};

// ============================================================================
// Module: General/index.tsx
// ============================================================================

export const IsaacOpossumGeneral = {
  id: "isaac_opossum",
  name: "Isaac Opossum",
  passel: "Passel/Opossum/Isaac",
  sex: "Jack",
  gender: "Male",
  compact: true,
  isCrafted: true,
  shoulderHeight: "3 feet and 1.5 inches",
  shoulderHeightInches: 37.5,
  maxRiderHeightInches: 52.44, // 4 feet 4.44 inches limit standard
  coat: "Light-Gray base with 8 evenly spaced dark-brown stripes of even thickness",
  furryFace: true,
  headOrientation: "Standard as real opossums",
  earOrientation: "Same as real opossums",
  voice: "Realistic opossum bark",
  religion: "Buddhism",
  ethnicity: "White",
  occupation: "Former US military veteran & active poacher hunter",
  relationships: "Brother of Ivan Opossum; in-law of Melissa, Ashley, Wanda, and Sandra Opossum"
};

// ============================================================================
// Module: profile.ts
// ============================================================================

export const IsaacOpossumProfile = {
  name: "Isaac Opossum",
  type: "Opossum",
  passel: "Opossum",
  compact: true,
  isCrafted: true,
  gender: "Male" as const,
  sex: "Jack",
  shoulderHeight: "3 feet and 1.5 inches",
  shoulderHeightInches: 37.5,
  bodyLength: "4 feet and 10 inches",
  bodyLengthInches: 58.0,
  bodyWidthInches: 27.5,
  headWidthInches: 25.5,
  headHeightInches: 24.5,
  headOrientation: "Standard as real opossums",
  color: {
    base: "Light-Gray with 8 dark-brown stripes",
    hex: "#D1D5DB"
  },
  skinColor: "Natural as a real opossum",
  skinHex: "#FFE4E1",
  furryFace: {
    isFurry: true,
    percentage: 100
  },
  noseColor: "Natural for real opossum",
  noseHex: "#EF4444",
  tail: {
    color: "Natural for real opossum",
    hex: "#FFC0CB",
    length: "Scaled for this opossum"
  },
  eyeColor: "Dark-brown",
  eyeHex: "#4A3728",
  earColor: {
    outer: "Natural for real opossum",
    outerHex: "#1A1A1A",
    inner: "Natural for real opossum",
    innerHex: "#FFB6C1"
  },
  earOrientation: "Same as real opossums",
  earLength: "Standard",
  pawColor: "Natural for opossums (including pads)",
  pawHex: "#C4A482",
  pawPadColor: "Natural pinkish pad",
  pawPadHex: "#FFB6C1",
  accessories: "None",
  religion: "Buddhism",
  ethnicity: "White",
  babylonFree: true,
  likes: [
    "Poacher hunting",
    "Tracking",
    "US Military service memories",
    "Brother Ivan",
    "Passel family",
    "Wildlife conservation"
  ]
};

// ============================================================================
// Module: Sounds/index.ts
// ============================================================================

export function playIsaacOpossumBark(ctx: AudioContext, isRetro: boolean, dest: AudioNode): void {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = isRetro ? "square" : "sawtooth";
  osc.frequency.setValueAtTime(250, now);
  osc.frequency.exponentialRampToValueAtTime(135, now + 0.18);

  gain.gain.setValueAtTime(0.35, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

  osc.connect(gain);
  gain.connect(dest);

  osc.start(now);
  osc.stop(now + 0.2);
}

export const IsaacOpossumSounds = {
  playBark: playIsaacOpossumBark
};

// ============================================================================
// Module: index.ts
// ============================================================================

export const IsaacOpossum: OpossumCharacter = {
  id: OpossumId.ISAAC_OPOSSUM,
  name: "Isaac Opossum",
  width: 27.5,
  length: 58,
  headWidth: 25.5,
  headHeight: 24.5,
  shoulderHeight: "3 feet and 1.5 inches",
  color: "Light-Gray (8 Dark-Brown Stripes)",
  eyeColor: "Dark-brown",
  noseColor: "Pinkish-red",
  tailColor: "Natural Pink",
  innerEarColor: "Natural Pink",
  gender: "Male",
  sex: "Jack",
  headOrientation: "Standard as real opossums",
  description: ISAAC_OPOSSUM_DESCRIPTION,
  playChatter: playIsaacOpossumBark
};

export const Isaac = {
  ...IsaacOpossumProfile,
  description: ISAAC_OPOSSUM_DESCRIPTION,
  dimensions: ISAAC_OPOSSUM_DIMENSIONS,
  general: IsaacOpossumGeneral,
  parts,
  sounds: IsaacOpossumSounds,
  character: IsaacOpossum
};

export default IsaacOpossum;

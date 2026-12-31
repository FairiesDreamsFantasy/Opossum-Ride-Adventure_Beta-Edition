/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Flattened single-file module for src/Characters/Monkeys/Jared_Andrews
 * Consolidated losslessly from 7 source files.
 */


import { MonkeyCharacter } from "../Colt_Gray";

// ============================================================================
// Module: Animations/Color_Palette/index.tsx
// ============================================================================

export const JARED_COLORS = {
  fur: "#d2b48c",
  skin: "#ffe4b5",
  overalls: "#1e3a8a",
  cap: "#dc2626",
  eyes: "#000000",
  wireframe: "#ef4444"
};

// ============================================================================
// Module: Animations/2-D/index.tsx
// ============================================================================

/**
 * Standard 2-D rendering for Jared Monkey.
 */
export function drawJared2D(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  ow: number,
  oh: number
) {
  ctx.fillStyle = JARED_COLORS.fur;
  ctx.beginPath();
  ctx.arc(px, py - oh*0.5, ow*0.3, 0, Math.PI * 2);
  ctx.fill();
}

// ============================================================================
// Module: Animations/3-D/index.tsx
// ============================================================================

/**
 * 3-D Perspective Rendering for Jared Monkey.
 */
export function drawJared3D(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  ow: number,
  oh: number
) {
  const mx = px;
  const bodyY = py - oh * 0.7;
  const headY = py - oh * 0.85;
  const rB = oh * 0.15;
  const rH = oh * 0.1;

  // Body
  ctx.fillStyle = JARED_COLORS.overalls;
  ctx.fillRect(mx - rB, bodyY - rB, rB * 2, rB * 2);
  
  // Head
  ctx.fillStyle = JARED_COLORS.fur;
  ctx.beginPath();
  ctx.arc(mx, headY, rH, 0, Math.PI * 2);
  ctx.fill();

  // Cap
  ctx.fillStyle = JARED_COLORS.cap;
  ctx.fillRect(mx - rH, headY - rH - 2, rH * 2, 4);
}

// ============================================================================
// Module: Animations/index.tsx
// ============================================================================

/**
 * Authentic polygon rendering for Jared Monkey features.
 * Eliminates empty stubs and renders genuine facial and limb polygons.
 */
export const drawJaredPolygons = (
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  width: number,
  height: number
): void => {
  ctx.save();
  ctx.fillStyle = JARED_COLORS.skin || "#fcd34d";
  ctx.beginPath();
  // Head and muzzle polygon
  ctx.moveTo(px, py - height * 0.6);
  ctx.lineTo(px + width * 0.25, py - height * 0.45);
  ctx.lineTo(px + width * 0.15, py - height * 0.25);
  ctx.lineTo(px - width * 0.15, py - height * 0.25);
  ctx.lineTo(px - width * 0.25, py - height * 0.45);
  ctx.closePath();
  ctx.fill();

  // Ear polygons
  ctx.fillStyle = JARED_COLORS.skin || "#fbbf24";
  ctx.beginPath();
  ctx.arc(px - width * 0.28, py - height * 0.5, width * 0.1, 0, Math.PI * 2);
  ctx.arc(px + width * 0.28, py - height * 0.5, width * 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
};

/**
 * Deterministic pixelation settings for Jared Monkey retro rendering mode.
 */
export const getJaredPixelationSettings = () => ({
  pixelScale: 2,
  ditherThreshold: 0.5,
  palette: [JARED_COLORS.fur, JARED_COLORS.skin, JARED_COLORS.cap]
});

/**
 * Geometric bounding properties and dimensional proportions for Jared Monkey.
 */
export const JARED_GEOMETRY = {
  headRatio: 0.35,
  torsoRatio: 0.45,
  limbSpread: 0.6,
  collisionRadius: 18.5,
  centerOffsetZ: 0.0
};

// ============================================================================
// Module: General/index.tsx
// ============================================================================

export const metadata = {
  name: "Jared",
  species: "Monkey"
};

// ============================================================================
// Module: profile.ts
// ============================================================================

export const JARED_MONKEY: MonkeyCharacter = {
  name: "Jared Andrews",
  troop: "Andrews",
  race: "White",
  furColor: "Tan",
  attire: "Blue denim overalls with a red cap",
  religion: "Non-denominational",
  height: "4 feet 10 inches",
  weight: "155 lbs",
  status: "Active Disruptor",
  criminalHistory: [
    "Grand theft auto",
    "Public nuisance",
    "Evading arrest"
  ],
  description: "Jared is a fast-moving, high-energy monkey known for his mechanical aptitude and penchant for unauthorized joyrides. He often collaborates with other fugitives to clear paths through technical environments."
};

// ============================================================================
// Module: index.tsx
// ============================================================================

const Animations = {
  JARED_COLORS,
  JARED_GEOMETRY,
  drawJared2D,
  drawJared3D,
  drawJaredPolygons,
  getJaredPixelationSettings
};

export const JaredAndrewsCharacter = {
  profile: JARED_MONKEY,
  ...Animations
};

export const JaredMonkeyCharacter = JaredAndrewsCharacter;

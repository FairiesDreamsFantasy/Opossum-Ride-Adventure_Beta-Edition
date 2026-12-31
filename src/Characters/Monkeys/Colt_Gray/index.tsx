/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Flattened single-file module for src/Characters/Monkeys/Colt_Gray
 * Consolidated losslessly from 10 source files.
 */


// ============================================================================
// Module: Animations/Color_Palette/index.tsx
// ============================================================================

export const COLT_COLORS = {
  fur: "#7c2d12",
  skin: "#fef08a",
  shirt: "#5c4033",
  pants: "#cf9f5a",
  shoes: "#374151",
  earsInner: "#fda4af",
  eyes: "#000000",
  mouth: "#4d1d11",
  wireframe: "#3b82f6"
};

// ============================================================================
// Module: Animations/2-D/index.tsx
// ============================================================================

/**
 * Standard 2-D rendering for Colt Monkey.
 */
export function drawColt2D(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  ow: number,
  oh: number
) {
  ctx.fillStyle = COLT_COLORS.fur;
  ctx.beginPath();
  ctx.arc(px, py - oh*0.5, ow*0.3, 0, Math.PI * 2);
  ctx.fill();
}

// ============================================================================
// Module: Animations/3-D/index.tsx
// ============================================================================

/**
 * 3-D Perspective Rendering for Colt Monkey.
 */
export function drawColt3D(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  ow: number,
  oh: number
) {
  const mx = px - ow * 0.05;
  const bodyY = py - oh * 0.72;
  const headY = py - oh * 0.88;
  const sizeBody = oh * 0.16;
  const sizeHead = oh * 0.1;

  ctx.strokeStyle = "#401b00";
  ctx.lineWidth = 1.2;

  // Tail
  ctx.strokeStyle = COLT_COLORS.shirt;
  ctx.lineWidth = Math.max(1, ow * 0.035);
  ctx.beginPath();
  ctx.moveTo(mx, bodyY);
  ctx.lineTo(mx - ow * 0.12, bodyY + 6);
  ctx.stroke();

  // Body Octagon
  ctx.fillStyle = COLT_COLORS.shirt;
  ctx.beginPath();
  const rB = sizeBody;
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4 + Math.PI / 8;
    const bx = mx + Math.cos(angle) * rB;
    const by = bodyY + Math.sin(angle) * rB;
    if (i === 0) ctx.moveTo(bx, by);
    else ctx.lineTo(bx, by);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Pants
  ctx.save();
  ctx.beginPath();
  ctx.rect(mx - rB, bodyY, rB * 2, rB);
  ctx.clip();
  ctx.fillStyle = COLT_COLORS.pants;
  ctx.fillRect(mx - rB, bodyY, rB * 2, rB);
  ctx.restore();
  ctx.stroke();

  // Head Hexagon
  ctx.fillStyle = COLT_COLORS.fur;
  ctx.beginPath();
  const rH = sizeHead;
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3;
    const hx = mx + Math.cos(angle) * rH;
    const hy = headY + Math.sin(angle) * rH;
    if (i === 0) ctx.moveTo(hx, hy);
    else ctx.lineTo(hx, hy);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Snout
  ctx.fillStyle = COLT_COLORS.skin;
  ctx.beginPath();
  ctx.moveTo(mx - rH * 0.6, headY + rH * 0.1);
  ctx.lineTo(mx + rH * 0.6, headY + rH * 0.1);
  ctx.lineTo(mx + rH * 0.4, headY + rH * 0.7);
  ctx.lineTo(mx - rH * 0.4, headY + rH * 0.7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Eyes
  ctx.fillStyle = COLT_COLORS.eyes;
  ctx.fillRect(mx - rH * 0.4 - 1.5, headY - rH * 0.2, 3, 3);
  ctx.fillRect(mx + rH * 0.4 - 1.5, headY - rH * 0.2, 3, 3);
}

// ============================================================================
// Module: Animations/Geometry/index.tsx
// ============================================================================

export const COLT_GEOMETRY = {
  bodyOctagonRadius: 0.16,
  headHexagonRadius: 0.1,
  snoutRatio: 0.6,
  tailSegments: 4
};

// ============================================================================
// Module: Animations/Polygons/index.tsx
// ============================================================================

/**
 * Draws Colt's vector polygon wireframe on Canvas
 */
export function drawColtPolygons(
  ctx: CanvasRenderingContext2D,
  px: number,
  py: number,
  ow: number,
  oh: number
) {
  ctx.strokeStyle = COLT_COLORS.wireframe;
  ctx.lineWidth = 1;
  ctx.strokeRect(px - ow / 2, py - oh, ow, oh);
}

// ============================================================================
// Module: Animations/Pixelations/index.tsx
// ============================================================================

export function getColtPixelationSettings(pixelSize: number) {
  return {
    characterId: "colt",
    retroScaleMultiplier: pixelSize > 3 ? 1.05 : 1.0,
    ditherIntensity: pixelSize > 1 ? 0.2 : 0.0,
  };
}

// ============================================================================
// Module: General/index.tsx
// ============================================================================

export const metadata = {
  name: "Colt",
  species: "Monkey"
};

// ============================================================================
// Module: profile.ts
// ============================================================================

export interface MonkeyCharacter {
  name: string;
  troop?: string;
  race: string;
  furColor: string;
  attire: string;
  religion: string;
  height: string;
  weight: string;
  criminalHistory: string[];
  status: string;
  description: string;
}

export const COLT_MONKEY: MonkeyCharacter = {
  name: "Colt Gray",
  troop: "Gray",
  race: "White",
  furColor: "Brown",
  attire: "Brown shirt, khaki pants, and typical prison shoes with no laces",
  religion: "Christianity/Catholic",
  height: "4 feet 8 inches",
  weight: "140 lbs",
  status: "On The Run",
  criminalHistory: [
    "Bank robbery",
    "Bullying at school",
    "Assault with a weapon (assaulting a family member with a leather belt) over snacks or materials",
    "Illegal babysitting without proper licensing and permits",
    "Cruelty to animals (accused of spanking a family dog with a broom handle)",
    "Christian Terrorism",
    "Use of weapons of mass destruction",
    "Murder",
    "Arson",
    "Battery of children",
    "Conspiracy to assault",
    "Making threats",
    "Gang-related crimes",
    "Truck bombing"
  ],
  description: "Colt is a known troublemaker who was recently arrested for causing a school shooting that caused the entire school to shut down. He was charged as an adult, and he was end up in jail. Well, he was in/out of jail during his earlier times for bullying someone at school, causing his parents to be held responsible for cruelty to children. Unfortunately, he became a fugitive when he escaped from prison, after he was convicted as an adult for serious gun crimes."
};

// ============================================================================
// Module: index.ts
// ============================================================================

export const ColtGrayCharacter = {
  profile: COLT_MONKEY
};

export const ColtMonkeyCharacter = ColtGrayCharacter;

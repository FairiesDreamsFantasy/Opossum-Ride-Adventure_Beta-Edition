/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Flattened single-file module for src/Characters/Deer/Moose/Wild_White
 * Consolidated losslessly from 7 source files.
 */


// ============================================================================
// Module: Animations/Color_Palette/index.tsx
// ============================================================================

export const WILD_WHITE_COW_PALETTE = {
  fur: "#FFFFFF",
  furShade: "#E2E8F0",
  furHighlight: "#FFFFFF",
  muzzleBase: "#F1F5F9",
  muzzleTip: "#F472B6", // Pink 10% muzzle tip (Strictly Cows only)
  muzzleTipShade: "#EC4899",
  hooves: "#F472B6", // Pink hooves
  hoofHighlight: "#FBCFE8",
  nostrils: "#374151",
  eyes: "#7F1D1D",
  eyeGlint: "#FCA5A5"
} as const;

export const WILD_WHITE_BULL_PALETTE = {
  fur: "#FFFFFF",
  furShade: "#E2E8F0",
  furHighlight: "#FFFFFF",
  muzzleBase: "#F1F5F9",
  muzzleTip: "#6F4E37", // Brown 10% muzzle tip (Bulls only)
  muzzleTipShade: "#5C3A21",
  hooves: "#111827", // Black hooves
  hoofHighlight: "#374151",
  antlers: "#FFFDD0", // Bright cream antlers
  antlerHighlight: "#FEF9C3",
  antlerOutline: "#D6CBA0",
  nostrils: "#1F2937",
  eyes: "#7F1D1D",
  eyeGlint: "#FCA5A5"
} as const;

export function getWildWhiteMoosePalette(mooseType: "Bull" | "Cow") {
  return mooseType === "Bull" ? WILD_WHITE_BULL_PALETTE : WILD_WHITE_COW_PALETTE;
}

// ============================================================================
// Module: General/index.tsx
// ============================================================================

export interface WildWhiteMaliciousMooseVariant {
  readonly variantId: string;
  readonly cohortIndex: number; // 1..32
  readonly genderOrdinal: number; // 1..16
  readonly name: ""; // Strictly unnamed wild moose
  readonly mooseName: ""; // Strictly unnamed wild moose
  readonly mooseType: "Bull" | "Cow";
  readonly isWildMoose: true;
  readonly isMalicious: true;
  readonly isRiddenByMonkey: false;
  readonly coatColorName: "White";
  readonly coatHex: "#FFFFFF";
  readonly muzzleTipPercentage: 10;
  readonly muzzleTipColorName: "Pink" | "Brown";
  readonly muzzleTipHex: string;
  readonly hoofColorName: "Pink" | "Black";
  readonly hoofHex: string;
  readonly hasAntlers: boolean;
  readonly antlerColorName: "Bright Cream" | "None";
  readonly antlerHex: string | null;
  readonly shoulderHeightM: number;
  readonly shoulderHeightFeet: number;
  readonly massKg: number;
  readonly antlerSpreadFeet: number;
  readonly baseTrotSpeed: number;
  readonly maxChargeSpeed: number;
  readonly baseAggression: number;
  readonly acousticSensitivity: number;
  readonly swerveSkill: number;
  readonly leapAgility: number;
  readonly staminaCapacity: number;
  readonly acousticPitchMultiplier: number;
}

export const WILD_WHITE_COHORT_TOTAL = 32 as const;

export const WILD_WHITE_COW_COUNT = 16 as const;

export const WILD_WHITE_BULL_COUNT = 16 as const;

function round2(n: number): number {
  return Number(n.toFixed(2));
}

function round3(n: number): number {
  return Number(n.toFixed(3));
}

function buildCohort(): readonly WildWhiteMaliciousMooseVariant[] {
  const list: WildWhiteMaliciousMooseVariant[] = [];

  for (let i = 0; i < WILD_WHITE_COHORT_TOTAL; i++) {
    const cohortIndex = i + 1;
    // Alternating Bull / Cow yields exact 16 Bulls + 16 Cows with interleaved arena pacing
    const isBull = i % 2 === 0;
    const genderOrdinal = Math.floor(i / 2) + 1; // 1..16
    const normalizedStep = (genderOrdinal - 1) / 15; // 0.0 .. 1.0
    const wave = Math.sin(cohortIndex * 1.13);

    const paddedIdx = String(genderOrdinal).padStart(2, "0");
    const variantId = isBull
      ? `wild_white_malicious_bull_${paddedIdx}`
      : `wild_white_malicious_cow_${paddedIdx}`;

    if (isBull) {
      const shoulderHeightM = round3(2.06 + normalizedStep * 0.14); // 2.06m..2.20m (~6.76..7.22 ft)
      const shoulderHeightFeet = round2(shoulderHeightM * 3.28084);
      const massKg = Math.round(540 + normalizedStep * 65); // 540..605 kg
      const antlerSpreadFeet = round2(5.2 + normalizedStep * 1.15); // 5.20..6.35 ft

      list.push({
        variantId,
        cohortIndex,
        genderOrdinal,
        name: "",
        mooseName: "",
        mooseType: "Bull",
        isWildMoose: true,
        isMalicious: true,
        isRiddenByMonkey: false,
        coatColorName: "White",
        coatHex: "#FFFFFF",
        muzzleTipPercentage: 10,
        muzzleTipColorName: "Brown",
        muzzleTipHex: WILD_WHITE_BULL_PALETTE.muzzleTip,
        hoofColorName: "Black",
        hoofHex: WILD_WHITE_BULL_PALETTE.hooves,
        hasAntlers: true,
        antlerColorName: "Bright Cream",
        antlerHex: WILD_WHITE_BULL_PALETTE.antlers,
        shoulderHeightM,
        shoulderHeightFeet,
        massKg,
        antlerSpreadFeet,
        baseTrotSpeed: round2(6.9 + normalizedStep * 0.75 + wave * 0.12),
        maxChargeSpeed: round2(18.6 + normalizedStep * 1.9 + wave * 0.25),
        baseAggression: round3(0.80 + normalizedStep * 0.12),
        acousticSensitivity: round3(0.76 + normalizedStep * 0.14),
        swerveSkill: round3(0.66 + (1 - normalizedStep) * 0.14),
        leapAgility: round3(0.70 + wave * 0.06),
        staminaCapacity: round3(1.16 + normalizedStep * 0.16),
        acousticPitchMultiplier: round3(0.92 + normalizedStep * 0.12)
      });
    } else {
      const shoulderHeightM = round3(1.85 + normalizedStep * 0.13); // 1.85m..1.98m (~6.07..6.50 ft)
      const shoulderHeightFeet = round2(shoulderHeightM * 3.28084);
      const massKg = Math.round(395 + normalizedStep * 45); // 395..440 kg

      list.push({
        variantId,
        cohortIndex,
        genderOrdinal,
        name: "",
        mooseName: "",
        mooseType: "Cow",
        isWildMoose: true,
        isMalicious: true,
        isRiddenByMonkey: false,
        coatColorName: "White",
        coatHex: "#FFFFFF",
        muzzleTipPercentage: 10,
        muzzleTipColorName: "Pink",
        muzzleTipHex: WILD_WHITE_COW_PALETTE.muzzleTip,
        hoofColorName: "Pink",
        hoofHex: WILD_WHITE_COW_PALETTE.hooves,
        hasAntlers: false,
        antlerColorName: "None",
        antlerHex: null,
        shoulderHeightM,
        shoulderHeightFeet,
        massKg,
        antlerSpreadFeet: 0,
        baseTrotSpeed: round2(6.5 + normalizedStep * 0.68 + wave * 0.12),
        maxChargeSpeed: round2(16.8 + normalizedStep * 1.65 + wave * 0.22),
        baseAggression: round3(0.71 + normalizedStep * 0.14),
        acousticSensitivity: round3(0.84 + normalizedStep * 0.1),
        swerveSkill: round3(0.78 + (1 - normalizedStep) * 0.11),
        leapAgility: round3(0.76 + wave * 0.06),
        staminaCapacity: round3(1.10 + normalizedStep * 0.14),
        acousticPitchMultiplier: round3(0.95 + normalizedStep * 0.12)
      });
    }
  }

  return Object.freeze(list);
}

export const WILD_WHITE_MALICIOUS_MOOSE_COHORT: readonly WildWhiteMaliciousMooseVariant[] = buildCohort();

const VARIANT_BY_ID: ReadonlyMap<string, WildWhiteMaliciousMooseVariant> = new Map(
  WILD_WHITE_MALICIOUS_MOOSE_COHORT.map((v) => [v.variantId, v])
);

export function getWildWhiteMaliciousMooseById(variantId?: string): WildWhiteMaliciousMooseVariant | undefined {
  if (!variantId) return undefined;
  return VARIANT_BY_ID.get(variantId);
}

export function getWildWhiteMaliciousMooseByIndex(index: number): WildWhiteMaliciousMooseVariant {
  const safeIdx = ((Math.trunc(index) % WILD_WHITE_COHORT_TOTAL) + WILD_WHITE_COHORT_TOTAL) % WILD_WHITE_COHORT_TOTAL;
  return WILD_WHITE_MALICIOUS_MOOSE_COHORT[safeIdx];
}

// ============================================================================
// Module: Animations/2-D/index.tsx
// ============================================================================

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

// ============================================================================
// Module: Animations/3-D/index.tsx
// ============================================================================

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

// ============================================================================
// Module: Animations/Polygons/index.tsx
// ============================================================================

export function drawWildWhiteMoosePolygons(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number = 96,
  h: number = 96,
  isBull: boolean = true
) {
  const palette = isBull ? WILD_WHITE_BULL_PALETTE : WILD_WHITE_COW_PALETTE;

  ctx.save();
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 1.25;

  // Torso polygon
  ctx.beginPath();
  ctx.moveTo(x - w * 0.42, y - h * 0.2);
  ctx.lineTo(x + w * 0.42, y - h * 0.2);
  ctx.lineTo(x + w * 0.32, y - h * 0.82);
  ctx.lineTo(x - w * 0.32, y - h * 0.82);
  ctx.closePath();
  ctx.stroke();

  // Head + 10% muzzle wireframe
  ctx.beginPath();
  ctx.moveTo(x - w * 0.22, y - h * 0.82);
  ctx.lineTo(x - w * 0.44, y - h * 0.96);
  ctx.lineTo(x - w * 0.04, y - h * 0.98);
  ctx.closePath();
  ctx.stroke();

  ctx.strokeStyle = palette.muzzleTip;
  ctx.beginPath();
  ctx.arc(x - w * 0.41, y - h * 0.94, Math.max(2, w * 0.04), 0, Math.PI * 2);
  ctx.stroke();

  // Hoof wireframe
  ctx.strokeStyle = palette.hooves;
  ctx.strokeRect(x - w * 0.3, y - h * 0.14, w * 0.14, h * 0.14);
  ctx.strokeRect(x + w * 0.2, y - h * 0.14, w * 0.14, h * 0.14);

  // Bright cream antler wireframe (Bulls only)
  if (isBull) {
    ctx.strokeStyle = WILD_WHITE_BULL_PALETTE.antlers;
    ctx.beginPath();
    ctx.moveTo(x - w * 0.15, y - h * 0.95);
    ctx.lineTo(x - w * 0.45, y - h * 1.16);
    ctx.lineTo(x + w * 0.25, y - h * 1.16);
    ctx.closePath();
    ctx.stroke();
  }

  ctx.restore();
}

// ============================================================================
// Module: Description/index.tsx
// ============================================================================

export const WILD_WHITE_MALICIOUS_MOOSE_DESCRIPTION = {
  cohortTitle: "Wild White Malicious Moose Cohort",
  totalCount: WILD_WHITE_COHORT_TOTAL,
  cowCount: WILD_WHITE_COW_COUNT,
  bullCount: WILD_WHITE_BULL_COUNT,
  isUnnamedWildCohort: true,
  commonTraits: [
    "Unmounted, unnamed wild moose (no personal names)",
    "Pure white coat across all 32 moose",
    "Front 10% muzzle tip from the tip of the snout",
    "Heightened malicious territorial charge aggression"
  ],
  cowTraits: [
    "White fur coat",
    "Pink muzzle tip covering 10% from the tip of the snout (strictly females only)",
    "Pink cloven hooves",
    "Antlerless cow moose profile"
  ],
  bullTraits: [
    "White fur coat",
    "Brown muzzle tip covering 10% from the tip of the snout",
    "Black cloven hooves",
    "Bright cream antlers"
  ]
} as const;

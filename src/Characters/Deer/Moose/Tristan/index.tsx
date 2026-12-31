/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Flattened single-file module for src/Characters/Deer/Moose/Tristan
 * Consolidated losslessly from 19 source files.
 */


import React from "react";

// ============================================================================
// Module: Animations/Color_Palette/Pattern_Palette/index.tsx
// ============================================================================

export const TRISTAN_COLOR_PALETTE = {
  fur: "#E5E4E2", // Platinum
  furShade: "#C9C8C5",
  antlers: "#808080", // Gray
  antlerOutline: "#52525B",
  eyes: "#16A34A", // Green
  hooves: "#D4AF37", // Gold
  muzzleTip: "#8B3A2B", // Reddish-brown (10% from tip of muzzle)
  nostrils: "#1F2937",
  hackles: "#D4D4D8"
};

export const TristanPatternPalette = {
  coatPattern: "Solid metallic platinum",
  muzzlePattern: "Reddish-brown patch covering front 10% from tip of muzzle"
};

// ============================================================================
// Module: Animations/2-D/index.tsx
// ============================================================================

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

// ============================================================================
// Module: Animations/3-D/index.tsx
// ============================================================================

export function drawTristan3D(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number = 96,
  h: number = 96,
  isMonkeyMounted: boolean = false
) {
  drawTristan2D(ctx, x, y, w, h);

  // Subtle 3-D platinum metallic sheen across flank
  ctx.save();
  ctx.translate(x, y);
  const sheenGrad = ctx.createRadialGradient(-w * 0.12, -h * 0.56, 2, 0, -h * 0.5, w * 0.44);
  sheenGrad.addColorStop(0, "rgba(255, 255, 255, 0.42)");
  sheenGrad.addColorStop(0.65, "rgba(229, 228, 226, 0.12)");
  sheenGrad.addColorStop(1, "rgba(100, 116, 139, 0.18)");
  ctx.fillStyle = sheenGrad;
  ctx.beginPath();
  ctx.ellipse(0, -h * 0.5, w * 0.45, h * 0.35, 0, 0, Math.PI * 2);
  ctx.fill();

  // 3-D Gold hoof highlight rim
  ctx.strokeStyle = TRISTAN_COLOR_PALETTE.hooves;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(-w * 0.3, -h * 0.14, w * 0.135, h * 0.14);

  if (isMonkeyMounted) {
    ctx.strokeStyle = "#8B3A2B";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, -h * 0.52, w * 0.22, h * 0.12, 0, 0, Math.PI);
    ctx.stroke();
  }
  ctx.restore();
}

// ============================================================================
// Module: Animations/Color_Palette/Texture_Palette/index.tsx
// ============================================================================

export const TristanTexturePalette = {
  furTexture: "Dense lustrous platinum winter-yearling coat",
  antlerTexture: "Matte gray rapid-growth bone",
  hoofTexture: "Polished solid gold keratin",
  muzzleTexture: "Reddish-brown 10% muzzle tip epidermis"
};

// ============================================================================
// Module: Description/Dimensions/index.tsx
// ============================================================================

export interface TristanDimensions {
  shoulderHeightFeet: number;
  shoulderHeightInches: number;
  snoutLengthRelative: number;
  reddishBrownMuzzlePercentage: number;
  antlerSpreadFeet: number;
  hoofThicknessFactor: number;
  yearlingBullAgeClass: string;
}

export const TRISTAN_DIMENSIONS: TristanDimensions = {
  shoulderHeightFeet: 7.0, // 7 feet for scale (oversized yearling bull)
  shoulderHeightInches: 84.0,
  snoutLengthRelative: 1.0,
  reddishBrownMuzzlePercentage: 10, // Reddish-brown on 10% from tip of his muzzle
  antlerSpreadFeet: 5.8,
  hoofThicknessFactor: 1.15,
  yearlingBullAgeClass: "Oversized Rapid-Growth Yearling Bull"
};

// ============================================================================
// Module: Animations/Geometry/index.tsx
// ============================================================================

export const TristanGeometry = {
  meshType: "quadrupedal-alces-oversized-yearling-bull",
  proportions: TRISTAN_DIMENSIONS,
  boundingRadius: 42,
  boundingBox: {
    width: 4.3,
    height: 7.0,
    depth: 7.8
  },
  antlerGeometry: "Rapid-growth gray yearling bull palmate rack"
};

// ============================================================================
// Module: Animations/Movements/index.tsx
// ============================================================================

export interface TristanMovementState {
  isWalking: boolean;
  isTrotting: boolean;
  isCantering: boolean;
  isGalloping: boolean;
  isSprinting: boolean;
  isCharging: boolean;
  isIncarcerated: boolean;
}

export const TRISTAN_CAPABILITIES = {
  movement: [
    "walk",
    "trot",
    "canter",
    "gallop",
    "sprint",
    "yearling_bull_charge"
  ],
  combat: [
    "gray_antler_ram",
    "gold_hoof_stomp",
    "explosive_sabotage_flashback"
  ],
  criminalHistory: [
    "tax_protest_chaos_at_taxation_office",
    "ice_cream_factory_bombing",
    "multi_year_fugitive_evasion",
    "currently_serving_prison_sentence"
  ]
};

export const TristanMovements = {
  calculatePhysics: (stateOrSprinting: TristanMovementState | boolean, timer: number) => {
    let speed = 1.25;
    if (typeof stateOrSprinting === "boolean") {
      speed = stateOrSprinting ? 2.6 : 1.25;
    } else if (stateOrSprinting.isIncarcerated) {
      speed = 0.45; // Measured cell pacing
    } else if (stateOrSprinting.isSprinting || stateOrSprinting.isCharging) {
      speed = 2.6;
    } else if (stateOrSprinting.isGalloping) {
      speed = 1.9;
    } else if (stateOrSprinting.isCantering) {
      speed = 1.45;
    }
    const stride = Math.sin(timer * 6.2) * speed * 3.0;
    return { stride, speed };
  }
};

// ============================================================================
// Module: Animations/Pixelations/index.tsx
// ============================================================================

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

// ============================================================================
// Module: Animations/Polygons/index.tsx
// ============================================================================

export function drawTristanPolygons(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number = 96,
  h: number = 96
) {
  ctx.save();
  ctx.strokeStyle = TRISTAN_COLOR_PALETTE.antlers;
  ctx.lineWidth = 1.3;

  // Torso polygon
  ctx.beginPath();
  ctx.moveTo(x - w * 0.42, y - h * 0.2);
  ctx.lineTo(x + w * 0.42, y - h * 0.2);
  ctx.lineTo(x + w * 0.32, y - h * 0.82);
  ctx.lineTo(x - w * 0.32, y - h * 0.82);
  ctx.closePath();
  ctx.stroke();

  // Head polygon
  ctx.beginPath();
  ctx.moveTo(x - w * 0.22, y - h * 0.82);
  ctx.lineTo(x - w * 0.42, y - h * 1.02);
  ctx.lineTo(x, y - h * 1.02);
  ctx.closePath();
  ctx.stroke();

  // Antler & gold hoof wireframe highlights
  ctx.strokeStyle = TRISTAN_COLOR_PALETTE.hooves;
  ctx.beginPath();
  ctx.moveTo(x - w * 0.15, y - h * 0.95);
  ctx.lineTo(x - w * 0.45, y - h * 1.16);
  ctx.lineTo(x + w * 0.25, y - h * 1.16);
  ctx.closePath();
  ctx.stroke();

  ctx.restore();
}

// ============================================================================
// Module: C/index.ts
// ============================================================================

const TRISTAN_ESTIMATED_DEBT_CENTS = 2099989482;

export const TristanTelemetryBridgeC = {
  // $20,999,894.82 stored cleanly in integer cents to avoid IEEE-754 rounding drift
  estimatedDebtCents: TRISTAN_ESTIMATED_DEBT_CENTS,
  shoulderHeightMm: 2134, // 7 feet = 84 in = 2133.6 mm
  muzzleReddishBrownRatioPermille: 100, // 10% from tip of muzzle

  formatDebtUsd: (cents: number = TRISTAN_ESTIMATED_DEBT_CENTS): string => {
    const safeCents = Math.max(0, Math.round(cents));
    const dollars = Math.floor(safeCents / 100);
    const remCents = String(safeCents % 100).padStart(2, "0");
    return `$${dollars.toLocaleString("en-US")}.${remCents}`;
  },

  computeCompoundedInterestCents: (
    principalCents: number = TRISTAN_ESTIMATED_DEBT_CENTS,
    annualRateBps: number = 500,
    yearsElapsed: number = 1
  ): number => {
    const rate = Math.max(0, annualRateBps) / 10000;
    const years = Math.max(0, yearsElapsed);
    return Math.round(principalCents * Math.pow(1 + rate, years));
  }
};

// ============================================================================
// Module: C_Plus_Plus/index.ts
// ============================================================================

const TRISTAN_OVERSIZED_YEARLING_MASS_KG = 495.0;

export const TristanKinematicsKernelCPP = {
  oversizedYearlingMassKg: TRISTAN_OVERSIZED_YEARLING_MASS_KG,
  shoulderHeightMeters: 2.1336, // 7.0 ft
  muzzlePatchFraction: 0.10, // 10% reddish-brown muzzle tip

  computeMomentum: (velocityMs: number, massKg: number = TRISTAN_OVERSIZED_YEARLING_MASS_KG): number => {
    return Number((massKg * velocityMs).toFixed(4));
  },

  computeAntlerChargeImpactJoules: (velocityMs: number): number => {
    return Number((0.5 * TRISTAN_OVERSIZED_YEARLING_MASS_KG * velocityMs * velocityMs).toFixed(2));
  },

  getYearlingAntlerExtents: (antlerSpreadFeet: number = 5.8): { halfWidthM: number; halfHeightM: number; halfDepthM: number } => {
    const halfWidthM = (antlerSpreadFeet * 0.3048) / 2.0;
    return {
      halfWidthM: Number(halfWidthM.toFixed(4)),
      halfHeightM: 0.31,
      halfDepthM: 0.38
    };
  }
};

// ============================================================================
// Module: C_Sharp/index.ts
// ============================================================================

export type TristanCustodyState =
  | "Incarcerated"
  | "PacingCell"
  | "FugitiveFlashback"
  | "AntlerCharge"
  | "Halted";

export interface ITristanStateDescriptor {
  id: string;
  custodyLocation: "Prison (Pending Implementation)";
  state: TristanCustodyState;
  debtUsd: number;
}

export class TristanBehaviorFSM_CSharp {
  private static descriptor: ITristanStateDescriptor = {
    id: "tristan_moose_villain",
    custodyLocation: "Prison (Pending Implementation)",
    state: "Incarcerated",
    debtUsd: 20999894.82
  };

  public static getDescriptor(): ITristanStateDescriptor {
    return { ...this.descriptor };
  }

  public static transition(nextState: TristanCustodyState): TristanCustodyState {
    this.descriptor.state = nextState;
    return this.descriptor.state;
  }
}

// ============================================================================
// Module: Description/index.tsx
// ============================================================================

export const TRISTAN_PARTS = {
  head: "yearling_bull_oversized_cranial_profile",
  snout: "standard_alces_muzzle_10pct_reddish_brown_tip",
  antlers: "gray_rapid_growth_yearling_rack",
  eyes: "green",
  fur: "solid_platinum",
  hooves: "gold",
  legs: "four_legged_oversized_yearling_stance"
};

export const TRISTAN_DESCRIPTION = `Tristan is a platinum moose (Alces alces) standing 7 feet tall at the shoulder with gray antlers, green eyes, gold hooves, and a reddish-brown muzzle tip covering 10% from the tip of his muzzle. Unlike other moose, he is an oversized yearling bull who grew remarkably fast. Exclusively Christian, materialistic, greedy, and a staunch capitalist, Tristan was a tax protester who opposed American taxation systems and fell into an estimated $20,999,894.82 of debt after being fired from his job for causing chaos at a taxation office. Seeking revenge against the company that fired him, he blew up an ice cream factory, went on the run for years as a fugitive, and today is serving prison time (Found in: Prison — planned for future implementation).`;

// ============================================================================
// Module: Sound/Synthesizer/index.tsx
// ============================================================================

export class TristanSoundSynthesizer {
  private ctx: AudioContext | null = null;

  constructor(audioContext?: AudioContext) {
    if (audioContext) {
      this.ctx = audioContext;
    }
  }

  private getContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtxClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtxClass) return null;
      this.ctx = new AudioCtxClass();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public playYearlingBullBellow(): { baseFreqHz: number; durationSec: number } {
    const ctx = this.getContext();
    if (!ctx) return { baseFreqHz: 128, durationSec: 0.72 };
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = "sawtooth";
    harmonic.type = "triangle";

    // Yearling bull pitch slightly brighter than full mature bull (128 Hz -> 74 Hz)
    osc.frequency.setValueAtTime(128, now);
    osc.frequency.exponentialRampToValueAtTime(74, now + 0.72);

    harmonic.frequency.setValueAtTime(192, now);
    harmonic.frequency.exponentialRampToValueAtTime(111, now + 0.72);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(920, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.24, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.72);

    osc.connect(filter);
    harmonic.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 0.72);
    harmonic.stop(now + 0.72);

    return { baseFreqHz: 128, durationSec: 0.72 };
  }

  public playGoldHoofStep(): { resonantFreqHz: number; durationSec: number } {
    const ctx = this.getContext();
    if (!ctx) return { resonantFreqHz: 240, durationSec: 0.11 };
    const now = ctx.currentTime;

    const thud = ctx.createOscillator();
    const goldRim = ctx.createOscillator();
    const gain = ctx.createGain();

    thud.type = "triangle";
    goldRim.type = "sine";

    thud.frequency.setValueAtTime(96, now);
    thud.frequency.exponentialRampToValueAtTime(40, now + 0.11);

    goldRim.frequency.setValueAtTime(240, now);
    goldRim.frequency.exponentialRampToValueAtTime(135, now + 0.09);

    gain.gain.setValueAtTime(0.26, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

    thud.connect(gain);
    goldRim.connect(gain);
    gain.connect(ctx.destination);

    thud.start(now);
    goldRim.start(now);
    thud.stop(now + 0.11);
    goldRim.stop(now + 0.11);

    return { resonantFreqHz: 240, durationSec: 0.11 };
  }
}

export const tristanSoundSynthesizer = new TristanSoundSynthesizer();

// ============================================================================
// Module: Python/index.ts
// ============================================================================

export const TristanGrowthModelerPython = {
  classification: "Oversized Rapid-Growth Yearling Bull Allometry",
  baselineYearlingShoulderFeet: 5.25,
  tristanShoulderFeet: 7.0,

  computeGrowthAccelerationRatio: (): number => {
    return Number((7.0 / 5.25).toFixed(4)); // 1.3333x rapid growth factor
  },

  estimateYearlingBodyMassKg: (shoulderFeet: number = 7.0): number => {
    // Allometric scaling M ~ L^2.85 anchored to 290 kg typical 5.25 ft yearling
    const ratio = Math.max(0.5, shoulderFeet / 5.25);
    return Number((290 * Math.pow(ratio, 2.85)).toFixed(2));
  }
};

// ============================================================================
// Module: Rust/index.ts
// ============================================================================

export class TristanAudioGuardRust {
  private static hoofTransientBuffer: Float32Array = new Float32Array(512);
  private static prisonLockEngaged: boolean = true;

  public static getStaticHoofBuffer(): Float32Array {
    return this.hoofTransientBuffer;
  }

  public static synthesizeGoldHoofTransient(distanceMeters: number): Float32Array {
    const attenuation = Math.max(0.1, 1.0 - distanceMeters / 100.0);
    for (let i = 0; i < this.hoofTransientBuffer.length; i++) {
      const metallicRing = Math.sin((i / this.hoofTransientBuffer.length) * Math.PI * 12) * 0.35;
      const decay = Math.exp(-i / 56.0);
      this.hoofTransientBuffer[i] = (metallicRing + (Math.random() * 2.0 - 1.0) * 0.65) * decay * attenuation;
    }
    return this.hoofTransientBuffer;
  }

  public static isPrisonCustodyLocked(): boolean {
    return this.prisonLockEngaged;
  }
}

// ============================================================================
// Module: Web_Assembly/index.ts
// ============================================================================

export const TristanSpatialProximityWASM = {
  format: "WASM 2.0 Flat Float32 Spatial Kernel",

  computeDistanceSquared: (
    x1: number, y1: number, z1: number,
    x2: number, y2: number, z2: number
  ): number => {
    const dx = x1 - x2;
    const dy = y1 - y2;
    const dz = z1 - z2;
    return Number((dx * dx + dy * dy + dz * dz).toFixed(4));
  },

  isWithinPrisonPerimeter: (
    x: number,
    z: number,
    cellCenterX: number = 0,
    cellCenterZ: number = 0,
    perimeterMeters: number = 12.0
  ): boolean => {
    const dx = x - cellCenterX;
    const dz = z - cellCenterZ;
    return dx * dx + dz * dz <= perimeterMeters * perimeterMeters;
  }
};

// ============================================================================
// Module: General/index.tsx
// ============================================================================

export const TristanMooseGeneral = {
  version: "1.0.0",
  id: "tristan_moose_villain",
  name: "Tristan",
  species: "Alces alces (Platinum Oversized Yearling Bull Moose)",
  gender: "Male (Oversized Yearling Bull)",
  role: "Villain / Incarcerated Fugitive Saboteur",
  dimensions: TRISTAN_DIMENSIONS,
  capabilities: TRISTAN_CAPABILITIES,
  movements: TristanMovements,
  sound: tristanSoundSynthesizer,
  polyglot: {
    c: TristanTelemetryBridgeC,
    cpp: TristanKinematicsKernelCPP,
    csharp: TristanBehaviorFSM_CSharp,
    python: TristanGrowthModelerPython,
    rust: TristanAudioGuardRust,
    wasm: TristanSpatialProximityWASM
  },
  colorPalette: {
    bodyColor: "Platinum",
    antlerColor: "Gray",
    hoofColor: "Gold",
    muzzleColor: "Reddish-brown (10% from tip of muzzle)"
  },
  eyes: {
    color: "Green"
  },
  traits: {
    religion: "Christianity (Exclusively)",
    babylonian: true,
    malicious: true,
    materialistic: true,
    greedy: true,
    capitalist: true,
    oversizedYearlingBull: true
  },
  criminalRecord: {
    estimatedDebtUSD: 20999894.82,
    taxOpposition: "Tax protester opposing American taxation systems",
    firingIncident: "Fired from his job for causing chaos at a taxation office someplace",
    iceCreamFactoryAttack: "Blew up an ice cream factory in revenge against the company that fired him",
    fugitiveEra: "Was on the run for years",
    currentStatus: "Serving prison time",
    foundIn: "Prison (not yet implemented, planned for future release)"
  },
  trivia: {
    summary:
      "Tristan is a 7-foot platinum oversized yearling bull moose with gray antlers, green eyes, gold hooves, and a reddish-brown muzzle tip covering 10% from the tip of his muzzle. Materialistic, greedy, capitalist, and exclusively Christian, he fell into $20,999,894.82 in debt after causing chaos at a taxation office, blew up an ice cream factory for revenge, fled for years, and is today serving prison time (Prison encounter planned for future implementation)."
  }
};

// ============================================================================
// Module: index.tsx
// ============================================================================

export const TristanCharacterDescription = {
  general: TristanMooseGeneral,
  dimensions: TRISTAN_DIMENSIONS,
  parts: TRISTAN_PARTS,
  colors: TRISTAN_COLOR_PALETTE,
  biography: TRISTAN_DESCRIPTION
};

export const TristanMoose: React.FC<{
  width?: number;
  height?: number;
  renderMode?: "2D" | "3D" | "Polygons" | "Pixelations";
  isMonkeyMounted?: boolean;
}> = ({
  width = 120,
  height = 120,
  renderMode = "3D",
  isMonkeyMounted = false
}) => {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);

    if (renderMode === "2D") {
      drawTristan2D(ctx, width / 2, height * 0.9, width * 0.8, height * 0.8);
    } else if (renderMode === "Polygons") {
      drawTristanPolygons(ctx, width / 2, height * 0.9, width * 0.8, height * 0.8);
    } else if (renderMode === "Pixelations") {
      drawTristanPixelations(ctx, width / 2, height * 0.9, width * 0.8, height * 0.8);
    } else {
      drawTristan3D(ctx, width / 2, height * 0.9, width * 0.8, height * 0.8, isMonkeyMounted);
    }
  }, [width, height, renderMode, isMonkeyMounted]);

  return (
    <div id="tristan-moose-container" className="flex flex-col items-center p-2 rounded-lg bg-slate-900/60 text-slate-100 border border-slate-400/40">
      <canvas
        id="tristan-moose-canvas"
        ref={canvasRef}
        width={width}
        height={height}
        className="drop-shadow-lg"
      />
      <div id="tristan-moose-metadata" className="mt-2 text-center text-xs space-y-0.5">
        <p id="tristan-moose-name" className="font-bold text-slate-200">{TristanMooseGeneral.name} (Platinum Oversized Yearling Bull)</p>
        <p id="tristan-moose-role" className="text-red-300">Role: Villain / Serving Prison Time</p>
        <p id="tristan-moose-height" className="text-slate-300">Height: {TRISTAN_DIMENSIONS.shoulderHeightFeet} ft</p>
      </div>
    </div>
  );
};

export default TristanMoose;

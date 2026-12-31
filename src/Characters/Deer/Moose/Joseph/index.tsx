/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Flattened single-file module for src/Characters/Deer/Moose/Joseph
 * Consolidated losslessly from 12 source files.
 */


import React from "react";

// ============================================================================
// Module: Animations/Color_Palette/Pattern_Palette/index.tsx
// ============================================================================

export const JOSEPH_COLOR_PALETTE = {
  fur: "#ffffff", // Pure White
  skin: "#fde2d0", // Bright peach with cream hue resembling a White person
  eyes: "#2563eb", // Vibrant Blue
  antlers: "#fef3c7", // Cream / White antlers
  antlerOutline: "#e2d5be",
  hooves: "#5c4033", // Brown hooves
  muzzleTip: "#f472b6", // Pink muzzle tip (15% from snout)
  nostrils: "#1e1e1e",
  hackles: "#f3f4f6" // Thick hackles along neck ridge
};

// ============================================================================
// Module: Animations/2-D/index.tsx
// ============================================================================

export function drawJoseph2D(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.save();
  ctx.translate(x, y);

  // Scaled dimensions: 1.5% taller than base 7.0 ft moose
  const scaleH = h * 1.015;
  const scaleW = w * 1.01;

  // Thick Hooves (20% thicker)
  ctx.fillStyle = JOSEPH_COLOR_PALETTE.hooves;
  const hoofW = scaleW * 0.144; // 20% thicker than baseline 0.12
  const hoofH = scaleH * 0.15;
  ctx.fillRect(-scaleW * 0.3 - hoofW * 0.1, -hoofH, hoofW, hoofH);
  ctx.fillRect(-scaleW * 0.1 - hoofW * 0.1, -hoofH, hoofW, hoofH);
  ctx.fillRect(scaleW * 0.1 - hoofW * 0.1, -hoofH, hoofW, hoofH);
  ctx.fillRect(scaleW * 0.25 - hoofW * 0.1, -hoofH, hoofW, hoofH);

  // Legs (White fur with peach skin tint)
  ctx.fillStyle = JOSEPH_COLOR_PALETTE.fur;
  ctx.fillRect(-scaleW * 0.3, -scaleH * 0.3, scaleW * 0.12, scaleH * 0.2);
  ctx.fillRect(-scaleW * 0.1, -scaleH * 0.3, scaleW * 0.12, scaleH * 0.2);
  ctx.fillRect(scaleW * 0.1, -scaleH * 0.3, scaleW * 0.12, scaleH * 0.2);
  ctx.fillRect(scaleW * 0.25, -scaleH * 0.3, scaleW * 0.12, scaleH * 0.2);

  // Torso / Body (Pure White Fur)
  ctx.beginPath();
  ctx.ellipse(0, -scaleH * 0.5, scaleW * 0.46, scaleH * 0.36, 0, 0, Math.PI * 2);
  ctx.fill();

  // Thick Hackles along neck ridge
  ctx.fillStyle = JOSEPH_COLOR_PALETTE.hackles;
  ctx.beginPath();
  ctx.moveTo(-scaleW * 0.05, -scaleH * 0.65);
  ctx.lineTo(-scaleW * 0.25, -scaleH * 0.88);
  ctx.lineTo(-scaleW * 0.12, -scaleH * 0.82);
  ctx.lineTo(scaleW * 0.05, -scaleH * 0.62);
  ctx.closePath();
  ctx.fill();

  // Neck & Head (White fur)
  ctx.fillStyle = JOSEPH_COLOR_PALETTE.fur;
  ctx.beginPath();
  ctx.moveTo(-scaleW * 0.1, -scaleH * 0.6);
  ctx.lineTo(-scaleW * 0.35, -scaleH * 0.85);
  ctx.lineTo(-scaleW * 0.15, -scaleH * 0.9);
  ctx.lineTo(0, -scaleH * 0.65);
  ctx.closePath();
  ctx.fill();

  // Snout (Length matching Angelica) with Bright Peach skin hue
  ctx.fillStyle = JOSEPH_COLOR_PALETTE.skin;
  ctx.beginPath();
  ctx.ellipse(-scaleW * 0.3, -scaleH * 0.82, scaleW * 0.15, scaleH * 0.1, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // Pink Muzzle Tip (15% of snout length from muzzle tip)
  ctx.fillStyle = JOSEPH_COLOR_PALETTE.muzzleTip;
  ctx.beginPath();
  ctx.ellipse(-scaleW * 0.37, -scaleH * 0.83, scaleW * 0.05, scaleH * 0.04, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // 1.5-inch diameter proportioned Nostrils
  ctx.fillStyle = JOSEPH_COLOR_PALETTE.nostrils;
  ctx.beginPath();
  ctx.arc(-scaleW * 0.36, -scaleH * 0.82, Math.max(1.5, scaleW * 0.015), 0, Math.PI * 2);
  ctx.fill();

  // Ears (20% larger than baseline)
  ctx.fillStyle = JOSEPH_COLOR_PALETTE.fur;
  ctx.beginPath();
  ctx.ellipse(-scaleW * 0.12, -scaleH * 0.92, scaleW * 0.096, scaleH * 0.048, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = JOSEPH_COLOR_PALETTE.skin;
  ctx.beginPath();
  ctx.ellipse(-scaleW * 0.12, -scaleH * 0.92, scaleW * 0.06, scaleH * 0.03, -0.5, 0, Math.PI * 2);
  ctx.fill();

  // Cream / White Antlers (Bull Moose Rack)
  ctx.fillStyle = JOSEPH_COLOR_PALETTE.antlers;
  ctx.strokeStyle = JOSEPH_COLOR_PALETTE.antlerOutline;
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  ctx.moveTo(-scaleW * 0.15, -scaleH * 0.9);
  ctx.quadraticCurveTo(-scaleW * 0.48, -scaleH * 1.18, -scaleW * 0.36, -scaleH * 0.95);
  ctx.quadraticCurveTo(-scaleW * 0.25, -scaleH * 1.05, -scaleW * 0.15, -scaleH * 0.9);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-scaleW * 0.05, -scaleH * 0.9);
  ctx.quadraticCurveTo(scaleW * 0.28, -scaleH * 1.18, scaleW * 0.16, -scaleH * 0.95);
  ctx.quadraticCurveTo(scaleW * 0.05, -scaleH * 1.05, -scaleW * 0.05, -scaleH * 0.9);
  ctx.fill();
  ctx.stroke();

  // Vibrant Blue Eyes
  ctx.fillStyle = JOSEPH_COLOR_PALETTE.eyes;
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

export function drawJoseph3D(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  isBreathingFire: boolean = false,
  isMonkeyMounted: boolean = false
) {
  drawJoseph2D(ctx, x, y, w, h);

  // Fire breath effect when activated
  if (isBreathingFire) {
    ctx.save();
    ctx.translate(x, y);
    const fireGrad = ctx.createRadialGradient(-w * 0.45, -h * 0.85, 2, -w * 0.7, -h * 0.85, w * 0.35);
    fireGrad.addColorStop(0, "rgba(255, 255, 200, 0.9)");
    fireGrad.addColorStop(0.3, "rgba(255, 140, 0, 0.8)");
    fireGrad.addColorStop(0.7, "rgba(220, 38, 38, 0.6)");
    fireGrad.addColorStop(1, "rgba(180, 0, 0, 0)");

    ctx.fillStyle = fireGrad;
    ctx.beginPath();
    ctx.moveTo(-w * 0.38, -h * 0.83);
    ctx.lineTo(-w * 0.75, -h * 0.98);
    ctx.lineTo(-w * 0.85, -h * 0.85);
    ctx.lineTo(-w * 0.75, -h * 0.72);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Visual saddle / harness zone for monkey riders
  if (isMonkeyMounted) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = "#854d0e";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, -h * 0.52, w * 0.22, h * 0.12, 0, 0, Math.PI);
    ctx.stroke();
    ctx.restore();
  }
}

// ============================================================================
// Module: Animations/Color_Palette/Texture_Palette/index.tsx
// ============================================================================

export const JOSEPH_TEXTURE_PALETTE = {
  furTexture: "smooth-white-matte",
  antlerTexture: "cream-dense-bone",
  hoofTexture: "thickened-sharp-keratin-20pct",
  skinTexture: "peach-cream-smooth-epidermis",
  hacklesTexture: "coarse-thick-crest"
};

// ============================================================================
// Module: Description/Dimensions/index.tsx
// ============================================================================

export interface JosephDimensions {
  shoulderHeightFeet: number;
  shoulderHeightInches: number;
  snoutLengthRelative: number;
  nostrilDiameterInches: number;
  pinkMuzzleTipPercentage: number;
  earScaleFactor: number;
  hoofThicknessFactor: number;
}

export const JOSEPH_DIMENSIONS: JosephDimensions = {
  shoulderHeightFeet: 7.105, // 1.5% taller than Angelica's 7.0 ft
  shoulderHeightInches: 85.26,
  snoutLengthRelative: 1.0, // Same as Angelica's snout length
  nostrilDiameterInches: 1.5,
  pinkMuzzleTipPercentage: 15, // 15% of snout length from muzzle
  earScaleFactor: 1.20, // 20% larger ears
  hoofThicknessFactor: 1.20 // 20% thicker hooves
};

// ============================================================================
// Module: Animations/Geometry/index.tsx
// ============================================================================

export const JOSEPH_GEOMETRY = {
  meshType: "quadrupedal-alces-bull",
  proportions: JOSEPH_DIMENSIONS,
  boundingRadius: 42,
  collisionBox: {
    width: 3.4,
    height: 7.105,
    depth: 8.2
  }
};

// ============================================================================
// Module: Animations/Movements/index.tsx
// ============================================================================

export interface JosephMovementState {
  isWalking: boolean;
  isTrotting: boolean;
  isCantering: boolean;
  isGalloping: boolean;
  isSprinting: boolean;
  isJumping: boolean;
  isDivingDown: boolean;
  isSwimming: boolean;
  isBreathingFire: boolean;
  isSlippedOnTile: boolean;
  isFlattened: boolean;
}

export const JOSEPH_CAPABILITIES = {
  movement: [
    "walk",
    "trot",
    "canter",
    "gallop",
    "sprint",
    "jump",
    "dive_down_high_surfaces",
    "swim_large_water_bodies"
  ],
  combat: [
    "kick_any_direction",
    "head_strikes",
    "antler_strikes",
    "breathe_fire"
  ],
  resilience: [
    "floods",
    "powerful_rain_storms",
    "subzero_temperatures"
  ],
  weaknesses: [
    "hot_deserts",
    "rock_stone_collisions",
    "wall_collisions",
    "railway_trains",
    "wolf_dog_coyote_bear_attacks",
    "smashed_flat_by_jumping_opossum_when_unmounted",
    "slipping_on_tile_floors_due_to_sharp_hooves",
    "getting_stuck_in_mines_and_hazardous_terrain"
  ]
};

export const JosephMovements = {
  calculatePhysics: (state: JosephMovementState, timer: number, surfaceType?: string) => {
    // Check slippery tile floor condition
    if (surfaceType === "tile" || surfaceType === "smooth_tile") {
      state.isSlippedOnTile = true;
    } else {
      state.isSlippedOnTile = false;
    }

    let speedMultiplier = 1.0;
    if (state.isSprinting) speedMultiplier = 2.2;
    else if (state.isGalloping) speedMultiplier = 1.8;
    else if (state.isCantering) speedMultiplier = 1.4;
    else if (state.isTrotting) speedMultiplier = 1.1;
    else if (state.isWalking) speedMultiplier = 0.8;
    else if (state.isSwimming) speedMultiplier = 0.6;

    const strideBob = Math.sin(timer * 5.2) * (speedMultiplier * 2.5);
    return {
      strideBob,
      speedMultiplier,
      isSlipped: state.isSlippedOnTile
    };
  }
};

// ============================================================================
// Module: Animations/Pixelations/index.tsx
// ============================================================================

export function drawJosephPixelations(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.save();
  const pixelSize = Math.max(3, Math.floor(w / 20));
  ctx.fillStyle = "#ffffff";
  
  // Pixel block core
  for (let r = -6; r <= 2; r++) {
    for (let c = -5; c <= 5; c++) {
      if (Math.abs(r) + Math.abs(c) < 9) {
        ctx.fillRect(x + c * pixelSize, y + r * pixelSize - h * 0.4, pixelSize - 1, pixelSize - 1);
      }
    }
  }

  // Antler pixel blocks
  ctx.fillStyle = "#fef3c7";
  ctx.fillRect(x - 6 * pixelSize, y - 9 * pixelSize - h * 0.4, pixelSize * 2, pixelSize);
  ctx.fillRect(x + 4 * pixelSize, y - 9 * pixelSize - h * 0.4, pixelSize * 2, pixelSize);

  ctx.restore();
}

// ============================================================================
// Module: Animations/Polygons/index.tsx
// ============================================================================

export function drawJosephPolygons(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.save();
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 1.2;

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

  // Antler polygon
  ctx.beginPath();
  ctx.moveTo(x - w * 0.15, y - h * 0.95);
  ctx.lineTo(x - w * 0.5, y - h * 1.2);
  ctx.lineTo(x + w * 0.3, y - h * 1.2);
  ctx.closePath();
  ctx.stroke();

  ctx.restore();
}

// ============================================================================
// Module: Sound/Synthesizer/index.tsx
// ============================================================================

export class JosephSoundSynthesizer {
  private ctx: AudioContext | null = null;

  constructor(audioContext?: AudioContext) {
    if (audioContext) {
      this.ctx = audioContext;
    }
  }

  private getContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtxClass();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    return this.ctx;
  }

  /**
   * Deep bull moose resonant bellow with evangelical brass harmonic overtone
   */
  public playBullBellow(): void {
    const ctx = this.getContext();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const subOsc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sawtooth";
    subOsc.type = "sine";

    // Frequency sweep from 115Hz down to 65Hz
    osc.frequency.setValueAtTime(115, now);
    osc.frequency.exponentialRampToValueAtTime(65, now + 0.85);

    subOsc.frequency.setValueAtTime(57.5, now);
    subOsc.frequency.exponentialRampToValueAtTime(32.5, now + 0.85);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.25, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);

    osc.connect(gain);
    subOsc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    subOsc.start(now);
    osc.stop(now + 0.85);
    subOsc.stop(now + 0.85);
  }

  /**
   * Crackling fire-breath audio synthesis
   */
  public playFireBreath(): void {
    const ctx = this.getContext();
    const now = ctx.currentTime;

    // White noise buffer for fire roar
    const bufferSize = ctx.sampleRate * 1.2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.9));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(800, now);
    filter.frequency.linearRampToValueAtTime(450, now + 1.2);
    filter.Q.value = 2.0;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.3, now + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(now);
    noise.stop(now + 1.2);
  }

  /**
   * Heavy 20% thickened hoofstep thud
   */
  public playThickHoofstep(): void {
    const ctx = this.getContext();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(85, now);
    osc.frequency.exponentialRampToValueAtTime(35, now + 0.12);

    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.12);
  }
}

export const josephSoundSynthesizer = new JosephSoundSynthesizer();

// ============================================================================
// Module: General/index.tsx
// ============================================================================

export const JosephMooseGeneral = {
  version: "1.0.0",
  id: "joseph_moose",
  name: "Joseph",
  otherNames: ["Joseph-Da-Angel"],
  species: "Alces alces (Bull Moose)",
  gender: "Male (Bull)",
  religion: "Evangelism (Ultra-Christian)",
  familyRelationship: "Brother / Brother-in-law to Angelica Moose",
  dimensions: JOSEPH_DIMENSIONS,
  capabilities: JOSEPH_CAPABILITIES,
  movements: JosephMovements,
  sound: josephSoundSynthesizer,
  prizedByMonkeys: true,
  monkeysCanRide: true,
  hasIntelligence: true,
  allies: ["Monkeys"],
  enemies: ["ALL opossums (Rastafari/crafted only)"],
  likes: [
    "Church",
    "Savior",
    "Angels",
    "Christianity",
    "Pseudoscience",
    "Materialism",
    "Capitalism",
    "His family"
  ],
  dislikes: [
    "Rastafari",
    "Lack of employment",
    "Taxes"
  ],
  trivia: {
    nameOrigin: "The name 'Joseph' is a 'Babylonian' Christian name.",
    cookingBackground: "Grills feral hog meat during church events; cooks exclusively for Evangelicals."
  }
};

// ============================================================================
// Module: index.tsx
// ============================================================================

export const JosephCharacterDescription = {
  general: JosephMooseGeneral,
  dimensions: JOSEPH_DIMENSIONS,
  colors: JOSEPH_COLOR_PALETTE,
  biography: `Joseph is Angelica's brother who is once a Catholic school student turned Evangelical. However; during his childhood; he was raised as a Catholic via his mother who used to work in the factory where they process beef for a restaurant that is located outside of this city where a family of opossums live. Joseph is technically Angelica's brother in law! When Joseph grew up as an older moose; he started seeking employment as a way to support his mother who is trying to get back to work,--after their beef supply has gone dry,--due to banning of factory farming of animals. Well, most of his family opposed factory farming, but they do own their own cattle farm where they farm cattle mainly for beef. Joseph did worked in a factory where they received demand for feral hog meat, and he became a skilled chef who grills feral hog meat during events at a church. When a factory for feral hog meat preparation has experienced an overload... Joseph has to switch to working at a restaurant to keep his chef skills current. However; he exclusively cooks for Evangelicals!`
};

export const JosephMoose: React.FC<{
  width?: number;
  height?: number;
  renderMode?: "2D" | "3D" | "Polygons" | "Pixelations";
  isBreathingFire?: boolean;
  isMonkeyMounted?: boolean;
}> = ({
  width = 120,
  height = 120,
  renderMode = "3D",
  isBreathingFire = false,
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
      drawJoseph2D(ctx, width / 2, height * 0.9, width * 0.8, height * 0.8);
    } else if (renderMode === "Polygons") {
      drawJosephPolygons(ctx, width / 2, height * 0.9, width * 0.8, height * 0.8);
    } else if (renderMode === "Pixelations") {
      drawJosephPixelations(ctx, width / 2, height * 0.9, width * 0.8, height * 0.8);
    } else {
      drawJoseph3D(ctx, width / 2, height * 0.9, width * 0.8, height * 0.8, isBreathingFire, isMonkeyMounted);
    }
  }, [width, height, renderMode, isBreathingFire, isMonkeyMounted]);

  return (
    <div id="joseph-moose-character-container" className="flex flex-col items-center p-2 rounded-lg bg-slate-900/40 text-slate-100">
      <canvas
        id="joseph-moose-canvas"
        ref={canvasRef}
        width={width}
        height={height}
        className="drop-shadow-md"
      />
      <div id="joseph-moose-metadata" className="mt-2 text-center text-xs space-y-0.5">
        <p id="joseph-moose-name" className="font-bold text-amber-200">{JosephMooseGeneral.name} ({JosephMooseGeneral.gender})</p>
        <p id="joseph-moose-height" className="text-slate-300">Height: {JOSEPH_DIMENSIONS.shoulderHeightFeet} ft (1.5% taller than Angelica)</p>
        <p id="joseph-moose-religion" className="text-emerald-300">{JosephMooseGeneral.religion}</p>
      </div>
    </div>
  );
};

export default JosephMoose;

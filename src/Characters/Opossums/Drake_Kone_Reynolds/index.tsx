/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Flattened single-file module for src/Characters/Opossums/Drake_Kone_Reynolds
 * Consolidated losslessly from 15 source files.
 */


import { OpossumCharacter, OpossumId } from "../../../types";

// ============================================================================
// Module: Animations/Color_Palette/index.tsx
// ============================================================================

export const DRAKE_COLOR_PALETTE = {
  baseFur: "#DC2626", // Striking red base coat
  stripes: "#E2E8F0", // Silver back stripes (7 stripes)
  stripeBorder: "#000000", // 1cm black border per stripe
  outerEar: "#451A03", // Dark-Brown outer ears
  innerEar: "#7C2D12", // Reddish-Brown inner ears
  nose: "#EF4444", // Bright red nose
  tail: "#DC2626", // Red tail (5% fur coverage)
  paws: "#F59E0B", // Gold paws
  pawPads: "#78350F", // Brown paw pads
  skinTone: "#A16207", // Light-Brown with warm undertone
  eyes: "#10B981", // Green eyes
  faceFur: "#B91C1C", // 30% furry face coverage tone
  thickness: "typical"
};

// ============================================================================
// Module: Description/Dimensions/index.tsx
// ============================================================================

export const DRAKE_KONE_REYNOLDS_DIMENSIONS = {
  width: 28, // 28 inches body width
  length: 72, // 6 feet (72 inches) excluding head and tail
  headWidth: 26, // 26 inches head width
  headHeight: 36, // 36 inches head height excluding ears
  shoulderHeight: "4 feet and 0 inches",
  maxRiderHeight: {
    feet: 4,
    inches: 4.44
  },
  snoutScale: 0.9, // 10% shorter than Dagmar's snout length
  tailScale: 0.7, // Shortened by 30% for scale (short-tailed opossum subtype)
  furryFaceCoveragePercentage: 30,
  tailFurryPercentage: 5,
  stockyBuild: true,
  stripeCount: 7,
  stripeWidthInches: 7,
  stripeBorderCentimeters: 1
};

// ============================================================================
// Module: Animations/Geometry/index.tsx
// ============================================================================

export const DRAKE_GEOMETRY = {
  torso: {
    width: DRAKE_KONE_REYNOLDS_DIMENSIONS.width,
    length: DRAKE_KONE_REYNOLDS_DIMENSIONS.length,
    stockyFactor: 1.15,
    stripeCount: 7,
    stripeWidth: 7, // inches
    stripeSpacing: (DRAKE_KONE_REYNOLDS_DIMENSIONS.length - 7 * 7) / 8
  },
  head: {
    width: DRAKE_KONE_REYNOLDS_DIMENSIONS.headWidth,
    height: DRAKE_KONE_REYNOLDS_DIMENSIONS.headHeight,
    orientation: "perched_forward",
    snoutRatio: DRAKE_KONE_REYNOLDS_DIMENSIONS.snoutScale
  },
  tail: {
    scaleRatio: DRAKE_KONE_REYNOLDS_DIMENSIONS.tailScale,
    furryRatio: 0.05
  },
  faceFurRatio: 0.30
};

// ============================================================================
// Module: Animations/2-D/index.tsx
// ============================================================================

export const renderDrake2D = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number = 1
) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Stocky Torso (Red)
  ctx.fillStyle = DRAKE_COLOR_PALETTE.baseFur;
  ctx.beginPath();
  ctx.ellipse(0, 0, 42, 28, 0, 0, Math.PI * 2);
  ctx.fill();

  // 7 Vertical Silver Stripes with 1cm black border and rounded ends
  for (let i = 0; i < 7; i++) {
    const stripeX = -27 + i * 9;
    const stripeHeight = 36 - Math.abs(i - 3) * 3;
    
    // Black border
    ctx.strokeStyle = DRAKE_COLOR_PALETTE.stripeBorder;
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(stripeX, -stripeHeight / 2);
    ctx.lineTo(stripeX, stripeHeight / 2);
    ctx.stroke();

    // Silver stripe fill
    ctx.strokeStyle = DRAKE_COLOR_PALETTE.stripes;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(stripeX, -stripeHeight / 2);
    ctx.lineTo(stripeX, stripeHeight / 2);
    ctx.stroke();
  }

  // Perched Forward Head
  ctx.fillStyle = DRAKE_COLOR_PALETTE.baseFur;
  ctx.beginPath();
  ctx.ellipse(35, -10, 22, 18, 0.15, 0, Math.PI * 2);
  ctx.fill();

  // 30% Furry Face Skin / Snout (10% shorter than Dagmar)
  ctx.fillStyle = DRAKE_COLOR_PALETTE.skinTone;
  ctx.beginPath();
  ctx.ellipse(48, -7, 12, 9, 0.1, 0, Math.PI * 2);
  ctx.fill();

  // Face Fur Overlay (30% coverage)
  ctx.fillStyle = DRAKE_COLOR_PALETTE.faceFur;
  ctx.beginPath();
  ctx.arc(42, -9, 7, 0, Math.PI * 2);
  ctx.fill();

  // Bright Red Nose
  ctx.fillStyle = DRAKE_COLOR_PALETTE.nose;
  ctx.beginPath();
  ctx.arc(58, -6, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Green Eye
  ctx.fillStyle = DRAKE_COLOR_PALETTE.eyes;
  ctx.beginPath();
  ctx.arc(42, -14, 3, 0, Math.PI * 2);
  ctx.fill();

  // Dark-Brown Outer Ears with Reddish-Brown Inner Ears
  ctx.fillStyle = DRAKE_COLOR_PALETTE.outerEar;
  ctx.beginPath();
  ctx.ellipse(26, -26, 8, 12, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = DRAKE_COLOR_PALETTE.innerEar;
  ctx.beginPath();
  ctx.ellipse(26, -26, 5, 8, -0.3, 0, Math.PI * 2);
  ctx.fill();

  // Short-Tailed Red Tail (30% shortened scale, 5% fur)
  ctx.strokeStyle = DRAKE_COLOR_PALETTE.tail;
  ctx.lineWidth = 4.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-40, 0);
  ctx.quadraticCurveTo(-55, -10, -60, -2);
  ctx.stroke();

  // Gold Paws with Brown Pads
  ctx.fillStyle = DRAKE_COLOR_PALETTE.paws;
  ctx.beginPath();
  ctx.arc(22, 26, 5.5, 0, Math.PI * 2);
  ctx.arc(-22, 26, 5.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = DRAKE_COLOR_PALETTE.pawPads;
  ctx.beginPath();
  ctx.arc(22, 27, 2.5, 0, Math.PI * 2);
  ctx.arc(-22, 27, 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
};

// ============================================================================
// Module: Animations/3-D/index.tsx
// ============================================================================

export const DRAKE_3D_MODEL = {
  meshId: "drake_kone_reynolds_stocky_mesh",
  material: {
    color: DRAKE_COLOR_PALETTE.baseFur,
    roughness: 0.8,
    metalness: 0.1
  },
  stripesCount: 7,
  stripeMaterial: {
    color: DRAKE_COLOR_PALETTE.stripes,
    borderColor: DRAKE_COLOR_PALETTE.stripeBorder
  },
  ears: {
    outer: DRAKE_COLOR_PALETTE.outerEar,
    inner: DRAKE_COLOR_PALETTE.innerEar
  },
  tail: {
    shortenedRatio: 0.7,
    furryPercent: 5
  },
  paws: {
    color: DRAKE_COLOR_PALETTE.paws,
    pads: DRAKE_COLOR_PALETTE.pawPads
  }
};

// ============================================================================
// Module: Animations/Movement/index.tsx
// ============================================================================

export const DRAKE_MOVEMENT = {
  usesJillTrot400ms: false,
  cadenceType: "jack_compact_cadence",
  stepCycleMs: 480, // Robust jack stride
  speedFactor: 1.02,
  bobAmplitude: 1.8,
  tailSwayFrequency: 1.2
};

// ============================================================================
// Module: Animations/Pixelations/index.tsx
// ============================================================================

export const DRAKE_PIXELATIONS = {
  gridSize: 32,
  palette: DRAKE_COLOR_PALETTE,
  renderMode: "pixel_crisp_aliased"
};

// ============================================================================
// Module: Animations/Polygons/index.tsx
// ============================================================================

export const DRAKE_POLYGONS = {
  headVertices: 18,
  torsoSegments: 14,
  stripePolygons: 7,
  earPolygons: 6,
  tailSegments: 10
};

// ============================================================================
// Module: Description/index.tsx
// ============================================================================

export const DRAKE_KONE_REYNOLDS_PARTS = {
  head: "perched_forward (26in width, 36in height excluding ears)",
  snout: "ten_percent_shorter_than_dagmar",
  ears: "dark_brown_outer_reddish_brown_inner",
  eyes: "vivid_green",
  nose: "bright_red",
  neck: "perched_forward_stocky",
  body: "stocky_red_coat_7_silver_stripes (28in width, 72in length excluding head/tail)",
  stripes: "7_vertical_silver_stripes_7in_wide_1cm_black_border_rounded_ends",
  fur: "Red base coat, typical fur thickness",
  skin: "Light-Brown with warm undertone (30% furry face coverage)",
  tail: "short_tailed_red_5_percent_furry (shortened 30% for scale)",
  legs: "stocky_four_legged_jack_cadence",
  paws: "gold_paws_with_brown_pads",
  accessories: []
};

export const DRAKE_KONE_REYNOLDS_DESCRIPTION = `Drake Kone-Reynolds is a robust, stocky male jack opossum standing comfortably for riders up to 4 feet tall. Devoted to the Rastafari faith and Babylon-Free livity, Drake is the brother-in-law of Dagmar and Roxanne Kone-Reynolds, with deep interests in Anime, Japanese culture, casino games, and diligent employment. Unlike the Jill opossums' 400ms elegant trot, Drake moves with a distinct, confident jack cadence and vocalizes with a typical opossum bark.`;

export const description = DRAKE_KONE_REYNOLDS_DESCRIPTION;

export const parts = DRAKE_KONE_REYNOLDS_PARTS;

// ============================================================================
// Module: General/index.tsx
// ============================================================================

export const DRAKE_KONE_REYNOLDS_GENERAL = {
  name: "Drake Kone-Reynolds",
  gender: "Male" as const,
  classification: "Compact" as const,
  craftedOpossum: true,
  babylonFree: true,
  religion: "Rastafari",
  passel: "Kone-Reynolds",
  kinship: {
    brotherInLawOfDagmar: true,
    brotherInLawOfRoxanne: true
  },
  interests: [
    "Anime",
    "Japanese culture",
    "Casino games",
    "Employment"
  ],
  maxRiderHeightFeet: 4,
  maxRiderHeightInches: 4.44,
  availableInSelectionScreen: true,
  category: "Compact"
};

// ============================================================================
// Module: Sounds/Bark/index.tsx
// ============================================================================

export const playDrakeBark = (
  ctx: AudioContext,
  isRetro: boolean = false,
  destination?: AudioNode
) => {
  try {
    if (ctx.state === "suspended") {
      ctx.resume();
    }

    const now = ctx.currentTime;
    const dest = destination || ctx.destination;

    // Primary Jack Bark Oscillator (Deeper, robust acoustic sweep)
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    // Bandpass filter for realistic animal chest-bark resonance
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(380, now);
    filter.Q.setValueAtTime(3.2, now);

    if (isRetro) {
      osc1.type = "square";
      osc2.type = "sawtooth";
    } else {
      osc1.type = "sawtooth";
      osc2.type = "triangle";
    }

    // Jack Bark Pitch Sweep (Quick attack sweep from 180Hz to 340Hz then down to 120Hz)
    osc1.frequency.setValueAtTime(190, now);
    osc1.frequency.exponentialRampToValueAtTime(340, now + 0.04);
    osc1.frequency.exponentialRampToValueAtTime(125, now + 0.16);

    osc2.frequency.setValueAtTime(140, now);
    osc2.frequency.exponentialRampToValueAtTime(280, now + 0.04);
    osc2.frequency.exponentialRampToValueAtTime(95, now + 0.16);

    // Dynamic Bark Gain Envelope
    gainNode.gain.setValueAtTime(0.001, now);
    gainNode.gain.linearRampToValueAtTime(0.24, now + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    // Node routing
    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(dest);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.19);
    osc2.stop(now + 0.19);
  } catch (err) {
    console.error("Error playing Drake bark sound:", err);
  }
};

// ============================================================================
// Module: Sounds/Synthesizer/index.tsx
// ============================================================================

export const DRAKE_SYNTHESIZER_PROFILE = {
  soundType: "typical_opossum_bark",
  baseFrequencyHz: 190,
  peakFrequencyHz: 340,
  endFrequencyHz: 125,
  attackTimeSec: 0.02,
  decayTimeSec: 0.16,
  filterType: "bandpass",
  filterQ: 3.2,
  waveform: {
    primary: "sawtooth",
    secondary: "triangle",
    retroPrimary: "square",
    retroSecondary: "sawtooth"
  }
};

// ============================================================================
// Module: index.tsx
// ============================================================================

export const DrakeKoneReynoldsOpossum: OpossumCharacter = {
  id: OpossumId.DRAKE_KONE_REYNOLDS,
  name: "Drake Kone-Reynolds",
  width: DRAKE_KONE_REYNOLDS_DIMENSIONS.width,
  length: DRAKE_KONE_REYNOLDS_DIMENSIONS.length,
  headWidth: DRAKE_KONE_REYNOLDS_DIMENSIONS.headWidth,
  headHeight: DRAKE_KONE_REYNOLDS_DIMENSIONS.headHeight,
  shoulderHeight: DRAKE_KONE_REYNOLDS_DIMENSIONS.shoulderHeight,
  color: "Red (7 Silver Stripes)",
  eyeColor: "Green",
  noseColor: "Red",
  tailColor: "Red",
  innerEarColor: "Reddish-Brown",
  gender: "Male",
  headOrientation: "perched forward",
  description: DRAKE_KONE_REYNOLDS_DESCRIPTION,
  playChatter: playDrakeBark
};

export default DrakeKoneReynoldsOpossum;

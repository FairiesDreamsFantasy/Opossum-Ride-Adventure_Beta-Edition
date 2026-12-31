/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Flattened single-file module for src/Characters/Opossums/Rudy_Kone-Reynolds
 * Consolidated losslessly from 13 source files.
 */


import { OpossumCharacter, OpossumId } from "../../../types";
import { playCompactOpossumSound } from "../../../System/Sound/SFX/Category/Opossum/Compact";

// ============================================================================
// Module: Animations/Color_Palette/index.tsx
// ============================================================================

export const RUDY_COLOR_PALETTE = {
  baseFur: "#FACC15", // Vibrant yellow base coat
  circlePattern: "#78350F", // Brown 6-inch circles
  circleBorder: "#000000", // 1-cm black thick border
  circleSpacingInches: 1.88,
  outerEar: "#EA580C", // Orange outer ear
  innerEar: "#991B1B", // Brownish-Red inner ear
  nose: "#991B1B", // Brownish-Red nose
  tail: "#451A03", // Dark-brown tail (7.128% furry)
  paws: "#78350F", // Brown paws
  skinTone: "#451A03", // Dark-brown skin
  eyes: "#2563EB", // Blue eyes
  faceFur: "#EAB308", // 30% furry face coverage tone
  thickness: "compact"
};

// ============================================================================
// Module: Animations/2-D/index.tsx
// ============================================================================

export const renderRudy2D = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number = 1
) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Compact Torso (Yellow Base)
  ctx.fillStyle = RUDY_COLOR_PALETTE.baseFur;
  ctx.beginPath();
  ctx.ellipse(0, 0, 38, 25, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pattern: Brown circles with 1cm black border, spaced evenly
  const circlePositions = [
    { cx: -20, cy: -6, r: 5.5 },
    { cx: -8, cy: 3, r: 5.5 },
    { cx: 5, cy: -5, r: 5.5 },
    { cx: 16, cy: 4, r: 5.5 }
  ];

  circlePositions.forEach(c => {
    // 1cm thick Black border
    ctx.strokeStyle = RUDY_COLOR_PALETTE.circleBorder;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(c.cx, c.cy, c.r, 0, Math.PI * 2);
    ctx.stroke();

    // Brown circle fill
    ctx.fillStyle = RUDY_COLOR_PALETTE.circlePattern;
    ctx.beginPath();
    ctx.arc(c.cx, c.cy, c.r - 1, 0, Math.PI * 2);
    ctx.fill();
  });

  // Standard Head (Yellow)
  ctx.fillStyle = RUDY_COLOR_PALETTE.baseFur;
  ctx.beginPath();
  ctx.ellipse(32, -8, 19, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // Dark-Brown Skin / Snout Area
  ctx.fillStyle = RUDY_COLOR_PALETTE.skinTone;
  ctx.beginPath();
  ctx.ellipse(44, -5, 11, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // 30% Furry Face Coverage
  ctx.fillStyle = RUDY_COLOR_PALETTE.faceFur;
  ctx.beginPath();
  ctx.arc(38, -7, 6, 0, Math.PI * 2);
  ctx.fill();

  // Brownish-Red Nose
  ctx.fillStyle = RUDY_COLOR_PALETTE.nose;
  ctx.beginPath();
  ctx.arc(53, -4, 3, 0, Math.PI * 2);
  ctx.fill();

  // Blue Eye
  ctx.fillStyle = RUDY_COLOR_PALETTE.eyes;
  ctx.beginPath();
  ctx.arc(38, -12, 3, 0, Math.PI * 2);
  ctx.fill();

  // Downward Dog-like Ears oriented to sides (Orange outer, Brownish-Red inner)
  ctx.fillStyle = RUDY_COLOR_PALETTE.outerEar;
  ctx.beginPath();
  ctx.ellipse(24, -14, 7, 13, 0.75, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = RUDY_COLOR_PALETTE.innerEar;
  ctx.beginPath();
  ctx.ellipse(25, -13, 4, 9, 0.75, 0, Math.PI * 2);
  ctx.fill();

  // Short Dark-Brown Tail (7.128% furry)
  ctx.strokeStyle = RUDY_COLOR_PALETTE.tail;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-36, 2);
  ctx.quadraticCurveTo(-48, -4, -52, 4);
  ctx.stroke();

  // Brown Paws
  ctx.fillStyle = RUDY_COLOR_PALETTE.paws;
  ctx.beginPath();
  ctx.arc(18, 23, 5, 0, Math.PI * 2);
  ctx.arc(-18, 23, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
};

// ============================================================================
// Module: Animations/3-D/index.tsx
// ============================================================================

export const RUDY_3D_MODEL = {
  meshId: "rudy_kone_reynolds_compact_mesh",
  material: {
    color: RUDY_COLOR_PALETTE.baseFur,
    roughness: 0.85,
    metalness: 0.05
  },
  patternMaterial: {
    circleColor: RUDY_COLOR_PALETTE.circlePattern,
    circleBorderColor: RUDY_COLOR_PALETTE.circleBorder
  },
  ears: {
    outer: RUDY_COLOR_PALETTE.outerEar,
    inner: RUDY_COLOR_PALETTE.innerEar,
    orientation: "downward_dog_like_sides"
  },
  tail: {
    color: RUDY_COLOR_PALETTE.tail,
    shortenedRatio: 0.65,
    furryPercent: 7.128
  },
  paws: {
    color: RUDY_COLOR_PALETTE.paws
  },
  face: {
    eyes: RUDY_COLOR_PALETTE.eyes,
    nose: RUDY_COLOR_PALETTE.nose,
    furryFacePercentage: 30
  }
};

// ============================================================================
// Module: Description/Dimensions/index.tsx
// ============================================================================

export const RUDY_KONE_REYNOLDS_DIMENSIONS = {
  shoulderHeight: "3 feet, 7.5 inches",
  shoulderHeightInches: 43.5,
  headOrientation: "Standard",
  earOrientation: "Downward (similar to a dog, oriented to sides)",
  eyeColor: "Blue",
  outerEarColor: "Orange",
  innerEarColor: "Brownish-Red",
  noseColor: "Brownish-Red",
  pawColor: "Brown",
  skinColor: "Dark-brown",
  color: {
    base: "Yellow",
    circles: {
      color: "Brown",
      diameterInches: 6,
      borderThicknessCentimeters: 1,
      borderColor: "Black",
      spacingInches: 1.88
    }
  },
  furryFace: {
    isFurry: true,
    percentage: 30
  },
  tail: {
    color: "Dark-brown",
    furryPercentage: 7.128,
    length: "Short"
  },
  compact: true,
  gender: "Male",
  ethnicity: "Black",
  religion: "Rastafari",
  babylonFree: true,
  roxannesBrother: true,
  interests: ["Football", "Space science", "Making music"],
  isRideable: true
};

// ============================================================================
// Module: Animations/Geometry/index.tsx
// ============================================================================

export const RUDY_GEOMETRY = {
  torso: {
    shoulderHeight: RUDY_KONE_REYNOLDS_DIMENSIONS.shoulderHeight,
    shoulderHeightInches: RUDY_KONE_REYNOLDS_DIMENSIONS.shoulderHeightInches,
    circleDiameterInches: 6,
    circleBorderCm: 1,
    circleSpacingInches: 1.88,
    compactScale: 0.92
  },
  head: {
    orientation: "Standard",
    faceFurCoverageRatio: 0.30
  },
  ears: {
    orientation: "Downward (similar to a dog, oriented to sides)",
    outerColor: "Orange",
    innerColor: "Brownish-Red"
  },
  tail: {
    length: "Short",
    furryRatio: 0.07128,
    scaleRatio: 0.65
  }
};

// ============================================================================
// Module: Animations/Movement/index.tsx
// ============================================================================

export const RUDY_MOVEMENT = {
  cadenceType: "compact_male_opossum_cadence",
  stepCycleMs: 460, // Agile, compact male stride
  speedFactor: 1.05,
  bobAmplitude: 1.5,
  tailSwayFrequency: 1.3,
  earBobAmount: 2.2, // Distinct downward dog-like ear oscillation during trot
  usesStandardCompactSoundSystem: true
};

// ============================================================================
// Module: Animations/Pixelations/index.tsx
// ============================================================================

export const RUDY_PIXELATIONS = {
  gridSize: 32,
  palette: RUDY_COLOR_PALETTE,
  pattern: "yellow_base_bordered_brown_circles",
  renderMode: "pixel_crisp_aliased"
};

// ============================================================================
// Module: Animations/Polygons/index.tsx
// ============================================================================

export const RUDY_POLYGONS = {
  headVertices: 16,
  torsoSegments: 16,
  circlePolygons: 12,
  earPolygons: 8, // Downward dog-style orientation polygonal profile
  tailSegments: 8
};

// ============================================================================
// Module: Description/index.tsx
// ============================================================================

export const RUDY_KONE_REYNOLDS_PARTS = {
  head: "standard_orientation_yellow_base",
  ears: "orange_outer_brownish_red_inner_downward_dog_like_sides",
  eyes: "blue",
  nose: "brownish_red",
  body: "yellow_base_with_brown_circles_6in_1cm_black_border_1_88in_spacing",
  fur: "Yellow base, 30% furry face coverage",
  skin: "Dark-brown",
  tail: "dark_brown_short_7_128_percent_furry",
  legs: "compact_male_cadence",
  paws: "brown",
  accessories: []
};

export const RUDY_KONE_REYNOLDS_DESCRIPTION = `Rudy Kone-Reynolds is a compact male opossum. Rooted in the Rastafari faith and steadfastly Babylon-Free, Rudy is the brother of Roxanne Kone-Reynolds, sharing vibrant passions for football, space science, and making music. He uses the dedicated compact male opossum sound system and is proudly selectable and rideable via the opossum selection screen.`;

export const description = RUDY_KONE_REYNOLDS_DESCRIPTION;

export const parts = RUDY_KONE_REYNOLDS_PARTS;

// ============================================================================
// Module: General/index.tsx
// ============================================================================

export class RudyKoneReynoldsGeneral {
  public static readonly entry = {
    id: "rudy_kone_reynolds",
    name: "Rudy Kone-Reynolds",
    lastName: "Kone-Reynolds",
    type: "Opossum",
    gender: "Male",
    ethnicity: "Black",
    shoulderHeight: "3 feet, 7.5 inches",
    headOrientation: "Standard",
    eyeColor: "Blue",
    noseColor: "Brownish-Red",
    outerEarColor: "Orange",
    innerEarColor: "Brownish-Red",
    earOrientation: "Downward (similar to a dog, oriented to sides)",
    color: "Yellow base, brown 6-inch circles with 1cm black border, spaced 1.88 inches",
    skinColor: "Dark-brown",
    pawColor: "Brown",
    tailColor: "Dark-brown",
    tailLength: "Short",
    furryFacePercentage: 30,
    tailFurryPercentage: 7.128,
    compact: true,
    religion: "Rastafari",
    babylonFree: true,
    roxannesBrother: true,
    interests: ["Football", "Space science", "Making music"],
    isRideable: true
  };

  public static getDetails() {
    return {
      id: "rudy_kone_reynolds",
      name: "Rudy Kone-Reynolds",
      lastName: "Kone-Reynolds",
      gender: "Male",
      ethnicity: "Black",
      color: "Yellow base with bordered brown circles",
      religion: "Rastafari",
      babylonFree: true
    };
  }
}

// ============================================================================
// Module: profile.ts
// ============================================================================

export const RudyProfile = {
  name: "Rudy Kone-Reynolds",
  type: "Opossum",
  compact: true,
  gender: "Male",
  ethnicity: "Black",
  shoulderHeight: "3 feet 7.5 inches",
  headOrientation: "Standard",
  color: {
    base: "Yellow",
    spots: {
      color: "Brown",
      size: "6 inch circles",
      border: "1cm black border",
      spacing: "1.88 inches"
    }
  },
  furryFace: {
    isFurry: true,
    percentage: 30
  },
  noseColor: "Brownish-Red",
  tail: {
    color: "Dark-brown",
    furryPercentage: 7.128,
    length: "Short"
  },
  eyeColor: "Blue",
  earColor: {
    outer: "Orange",
    inner: "Brownish-Red"
  },
  earOrientation: "Downward",
  religion: "Rastafari",
  babylonFree: true,
  skinColor: "Dark-brown",
  pawColor: "Brown",
  roxannesBrother: true,
  interests: ["Football", "Space science", "Making music"],
  isRideable: true
};

// ============================================================================
// Module: index.ts
// ============================================================================

export const playRudyCompactSound = (_ctx?: AudioContext, _isRetro?: boolean, _dest?: AudioNode) => {
  playCompactOpossumSound("chuff", 0.92);
};

export const RudyKoneReynoldsOpossum: OpossumCharacter = {
  id: OpossumId.RUDY_KONE_REYNOLDS,
  name: "Rudy Kone-Reynolds",
  width: 27,
  length: 64,
  headWidth: 24,
  headHeight: 32,
  shoulderHeight: RUDY_KONE_REYNOLDS_DIMENSIONS.shoulderHeight,
  color: "Yellow (Brown Circles)",
  eyeColor: "Blue",
  noseColor: "Brownish-Red",
  tailColor: "Dark-brown",
  innerEarColor: "Brownish-Red",
  gender: "Male",
  sex: "Jack",
  headOrientation: "Standard",
  description: RUDY_KONE_REYNOLDS_DESCRIPTION,
  playChatter: playRudyCompactSound
};

export const RudyKoneReynolds = {
  ...RudyProfile,
  description: RUDY_KONE_REYNOLDS_DESCRIPTION,
  dimensions: RUDY_KONE_REYNOLDS_DIMENSIONS,
  general: RudyKoneReynoldsGeneral,
  parts,
  character: RudyKoneReynoldsOpossum
};

export default RudyKoneReynoldsOpossum;

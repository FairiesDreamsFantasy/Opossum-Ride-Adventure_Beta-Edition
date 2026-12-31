/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Flattened single-file module for src/Characters/Opossums/Eugene_Rose
 * Consolidated losslessly from 13 source files.
 */


import React from "react";
import { playCompactOpossumSound } from "../../../System/Sound/SFX/Category/Opossum/Compact";
import { OpossumCharacter, OpossumId } from "../../../types";

// ============================================================================
// Module: Animations/Color_Palette/index.ts
// ============================================================================

export const EugeneRoseColorPalette = {
  bodyFur: "#9CA3AF", // Light-Gray
  skin: "#FFEDD5",    // Peach
  outerEar: "#374151",// Dark-Gray
  innerEar: "#EC4899",// Pink
  eye: "#10B981",     // Green
  nose: "#EC4899",    // Pink
  tail: "#EC4899",    // Pink
  paw: "#FFFFFF",     // White
  pawPad: "#FFEDD5"   // Peach
};

// ============================================================================
// Module: Animations/2-D/index.tsx
// ============================================================================

interface EugeneRose2DProps {
  width?: number;
  height?: number;
  className?: string;
}

export const EugeneRose2DAnimation: React.FC<EugeneRose2DProps> = ({
  width = 120,
  height = 90,
  className = ""
}) => {
  return (
    <svg width={width} height={height} viewBox="0 0 120 90" className={className}>
      {/* Body */}
      <ellipse cx="60" cy="55" rx="35" ry="22" fill={EugeneRoseColorPalette.bodyFur} />
      {/* Furry Face */}
      <polygon points="25,55 5,50 25,42" fill={EugeneRoseColorPalette.bodyFur} />
      {/* Pink Nose */}
      <circle cx="5" cy="50" r="3.5" fill={EugeneRoseColorPalette.nose} />
      {/* Green Eye */}
      <circle cx="22" cy="46" r="3" fill={EugeneRoseColorPalette.eye} />
      {/* Upright Dark Gray Outer Ear */}
      <ellipse cx="38" cy="30" rx="7" ry="12" fill={EugeneRoseColorPalette.outerEar} />
      {/* Upright Pink Inner Ear */}
      <ellipse cx="38" cy="30" rx="4" ry="8" fill={EugeneRoseColorPalette.innerEar} />
      {/* White Paws */}
      <rect x="35" y="72" width="7" height="10" rx="3" fill={EugeneRoseColorPalette.paw} />
      <rect x="75" y="72" width="7" height="10" rx="3" fill={EugeneRoseColorPalette.paw} />
      {/* Pink Tail */}
      <path d="M 95 55 Q 110 50 115 65" stroke={EugeneRoseColorPalette.tail} strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
};

// ============================================================================
// Module: Animations/3-D/index.tsx
// ============================================================================

interface EugeneRose3DProps {
  width?: number;
  height?: number;
  className?: string;
}

export const EugeneRose3DAnimation: React.FC<EugeneRose3DProps> = (props) => {
  return (
    <div className="relative transform-gpu transition-all duration-300 hover:scale-105">
      <EugeneRose2DAnimation {...props} />
    </div>
  );
};

// ============================================================================
// Module: Animations/Geometry/index.ts
// ============================================================================

export const EugeneRoseGeometry = {
  shoulderHeightInches: 46.00932,
  bodyWidthInches: 28.0,
  bodyLengthInches: 72.0,
  headWidthInches: 26.5,
  headHeightInches: 28.0,
  tailLengthInches: 22.0,
  earOrientation: "upright" as const,
  furryFace: true
};

// ============================================================================
// Module: Animations/Movement/index.ts
// ============================================================================

export const EugeneRoseMovement = {
  strideLength: 22,
  bobFrequency: 1.8,
  tailSwayAngle: 12,
  earTwitchRate: 0.25,
  trotSpeedMultiplier: 1.05
};

// ============================================================================
// Module: Animations/Pixelations/index.ts
// ============================================================================

export const EugeneRosePixelations = {
  pixelGridSize: 32,
  spriteScale: 1.0,
  palette: [
    "#9CA3AF", // Fur
    "#FFEDD5", // Skin / PawPad
    "#374151", // Outer Ear
    "#EC4899", // Inner Ear / Nose / Tail
    "#10B981", // Eye
    "#FFFFFF"  // Paw
  ]
};

// ============================================================================
// Module: Animations/Polygons/index.ts
// ============================================================================

export const EugeneRosePolygons = {
  bodyMeshComplexity: "compact_standard",
  furryFaceSubdivisions: 4,
  earMeshType: "upright_oval",
  tailMeshSegments: 12
};

// ============================================================================
// Module: Description/index.ts
// ============================================================================

export const EUGENE_ROSE_DESCRIPTION = `Eugene Rose is a light-gray compact jack opossum from the Rose passel with a shoulder height of 3 feet and 10.00932 inches, body length of 6 feet, peach skin, pink nose, dark-gray outer ears, pink inner ears, green eyes, white paws, and a full furry face. Raised by his mother alongside large Rose passel members, Eugene developed growth restrictions in early youth due to lactose intolerance. Reaching 2 feet 5 inches at age 8 and maturing at 3 feet 10.1 inches, Eugene embraced science, Japanese culture, writing, anime, gaming, and farming. He proudly operates amusement park opossum rides so that idren, dwarfs, and small riders can enjoy riding experiences. Eugene maintains an 89.9% resemblance to real-world opossums while remaining a dedicated Rastafari/Shintoist member of the Rose passel.`;

export const EUGENE_ROSE_DIMENSIONS = {
  shoulderHeight: "3 feet and 10.00932 inches",
  shoulderHeightInches: 46.00932,
  bodyLength: "6 feet",
  bodyLengthInches: 72.0,
  bodyWidthInches: 28.0,
  headWidthInches: 26.5,
  headHeightInches: 28.0,
  tailLengthInches: 22.0
};

export const parts = {
  head: {
    furryFace: true,
    percentage: 100,
    eyeColor: "Green",
    noseColor: "Pink",
    outerEarColor: "Dark-Gray",
    innerEarColor: "Pink",
    earOrientation: "Upright"
  },
  body: {
    furColor: "Light-Gray",
    skinColor: "Peach",
    pattern: "None (Solid Light-Gray)"
  },
  limbs: {
    pawColor: "White",
    pawPadColor: "Peach"
  },
  tail: {
    color: "Pink",
    furryPercentage: 0
  }
};

// ============================================================================
// Module: General/index.ts
// ============================================================================

export const EugeneRoseGeneral = {
  id: "eugene_rose",
  name: "Eugene Rose",
  title: "The Compact Rose Passel Jack",
  category: "Compact Crafted Opossum",
  passel: "Rose",
  overview: "Eugene Rose is a light-gray opossum from the Rose passel who reached a shoulder height of 3 feet and 10.00932 inches. He was raised by his mother alongside large Rose opossums like Saffron, Roxanne, and Ruth. Rendered lactose intolerant in early youth, Eugene grew smaller than his siblings but embraced science, farming, writing, and gaming. He proudly operates opossum rides for idren and dwarfs at amusement parks.",
  biography: {
    birthPassel: "Rose Passel",
    childhoodGrowth: "At age 8, Eugene reached 2 feet and 5 inches due to lactose intolerance growth restrictions. His friends and family encouraged him to pursue science and community work.",
    adulthoodHeight: "3 feet and 10.00932 inches (approx. 3' 10.1\")",
    vocation: "Amusement park ride operator providing safe, enjoyable opossum rides for small riders, idren, and dwarfs.",
    resemblanceToRealWorldOpossum: "89.9%"
  },
  registryPaths: {
    characterFolder: "Characters/Opossums/Eugene_Rose/",
    compactCraftedRegistry: "System/Registry/Characters/Opossums/Compact/Crafted/Eugene_Rose/",
    passelRegistry: "System/Registry/Characters/Opossums/Passel/Rose/Eugene/"
  }
};

// ============================================================================
// Module: profile.ts
// ============================================================================

export const EugeneRoseProfile = {
  name: "Eugene Rose",
  type: "Opossum",
  passel: "Rose",
  compact: true,
  isCrafted: true,
  gender: "Male",
  sex: "Jack",
  shoulderHeight: "3 feet and 10.00932 inches",
  shoulderHeightInches: 46.00932,
  bodyLength: "6 feet",
  bodyLengthInches: 72.0,
  bodyWidthInches: 28.0,
  headOrientation: "Standard",
  color: {
    base: "Light-Gray",
    hex: "#9CA3AF"
  },
  skinColor: "Peach",
  skinHex: "#FFEDD5",
  furryFace: {
    isFurry: true,
    percentage: 100
  },
  noseColor: "Pink",
  noseHex: "#EC4899",
  tail: {
    color: "Pink",
    hex: "#EC4899",
    length: "Conventional"
  },
  eyeColor: "Green",
  eyeHex: "#10B981",
  earColor: {
    outer: "Dark-Gray",
    outerHex: "#374151",
    inner: "Pink",
    innerHex: "#EC4899"
  },
  earOrientation: "Upright",
  earLength: "Conventional",
  pawColor: "White",
  pawHex: "#FFFFFF",
  pawPadColor: "Peach",
  pawPadHex: "#FFEDD5",
  religion: "Rastafari or Shintoism",
  babylonFree: true,
  likes: [
    "Japanese culture",
    "Working at amusement parks",
    "Anime",
    "Writing",
    "Gaming",
    "Farming"
  ],
  dislikes: [
    "Police brutality",
    "Corruption of any kind",
    "Poachers",
    "Babylonian practices"
  ],
  isRideable: true,
  resemblancePercentage: 89.9
};

// ============================================================================
// Module: Sounds/index.ts
// ============================================================================

export const playEugeneCompactSound = (_ctx?: AudioContext, _isRetro?: boolean, _dest?: AudioNode) => {
  playCompactOpossumSound("chuff", 0.95);
};

export const EugeneRoseSounds = {
  playChatter: playEugeneCompactSound
};

// ============================================================================
// Module: index.ts
// ============================================================================

export const EugeneRoseOpossum: OpossumCharacter = {
  id: OpossumId.EUGENE_ROSE,
  name: "Eugene Rose",
  width: 28,
  length: 72,
  headWidth: 26.5,
  headHeight: 28,
  shoulderHeight: EUGENE_ROSE_DIMENSIONS.shoulderHeight,
  color: "Light-Gray",
  eyeColor: "Green",
  noseColor: "Pink",
  tailColor: "Pink",
  innerEarColor: "Pink",
  gender: "Male",
  sex: "Jack",
  headOrientation: "Standard",
  description: EUGENE_ROSE_DESCRIPTION,
  playChatter: playEugeneCompactSound
};

export const EugeneRose = {
  ...EugeneRoseProfile,
  description: EUGENE_ROSE_DESCRIPTION,
  dimensions: EUGENE_ROSE_DIMENSIONS,
  general: EugeneRoseGeneral,
  parts,
  sounds: EugeneRoseSounds,
  character: EugeneRoseOpossum
};

export default EugeneRoseOpossum;

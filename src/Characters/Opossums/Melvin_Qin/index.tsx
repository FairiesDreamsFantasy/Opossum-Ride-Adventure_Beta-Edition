/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Flattened single-file module for src/Characters/Opossums/Melvin_Qin
 * Consolidated losslessly from 6 source files.
 */


import { OpossumCharacter, OpossumId } from "../../../types";

// ============================================================================
// Module: Animations/index.tsx
// ============================================================================

export const MelvinQinAnimations = {
  gait: "compact_jack_trot",
  strideLengthInches: 22.0,
  headBobFrequencyHz: 1.8,
  earTwitchCadenceSeconds: 3.5,
  tailSwayDegrees: 8.5
};

// ============================================================================
// Module: Description/index.ts
// ============================================================================

export const MELVIN_QIN_DESCRIPTION = `Melvin is a small opossum who is part of a "Qin" passel. He is a true Japanese/American opossum who has his family who established a new home in Texas to spread Japanese culture with a meaningful purpose. He is also Amara's brother in law. Melvin has been studying USA for a while, and he's born and raised in USA! He does a collection of model vehicles for a scientific study.`;

export const MELVIN_QIN_DIMENSIONS = {
  shoulderHeight: "3.5 feet",
  shoulderHeightInches: 42.0,
  bodyLength: "5 feet and 8 inches",
  bodyLengthInches: 68.0,
  bodyWidthInches: 34.0,
  headWidthInches: 32.0,
  headHeightInches: 30.0,
  tailLengthInches: 20.0
};

export const parts = {
  head: {
    furryFace: true,
    percentage: 50,
    eyeColor: "Dark-Green",
    noseColor: "Brown",
    outerEarColor: "Red",
    innerEarColor: "Brown",
    earOrientation: "Downward, side oriented like a dog of certain breed",
    headOrientation: "perched forward with inquisitive focus in standard natural orientation"
  },
  body: {
    furColor: "Light-tan",
    skinColor: "Peach with a yellowish hue",
    pattern: "None (Solid Light-tan)"
  },
  limbs: {
    pawColor: "White",
    pawPadColor: "Peach"
  },
  tail: {
    color: "Brown",
    furryPercentage: 0
  }
};

// ============================================================================
// Module: General/index.ts
// ============================================================================

export const MelvinQinGeneral = {
  id: "melvin_qin",
  name: "Melvin Qin",
  title: "The Compact Qin Passel Jack",
  category: "Compact Crafted Opossum",
  passel: "Qin",
  overview: "Melvin is a small opossum who is part of a 'Qin' passel. He is a true Japanese/American opossum who has his family who established a new home in Texas to spread Japanese culture with a meaningful purpose. He is also Amara's brother in law. Melvin has been studying USA for a while, and he's born and raised in USA! He does a collection of model vehicles for a scientific study.",
  biography: {
    birthPassel: "Qin Passel",
    heritage: "Japanese/American",
    religion: "Shintoism only",
    kinship: "Brother-in-law to Amara Qin",
    location: "Texas, USA",
    vocation: "Model vehicle collector and scientific researcher",
    interests: ["Americana", "People", "Travel", "Automobiles/Vehicles"],
    adulthoodHeight: "3.5 feet (42 inches)",
    voiceSystem: "Realistic opossum bark"
  },
  registryPaths: {
    characterFolder: "Characters/Opossums/Melvin_Qin/",
    compactCraftedRegistry: "System/Registry/Characters/Opossums/Compact/Crafted/Melvin_Qin/",
    passelRegistry: "System/Registry/Characters/Opossums/Passel/Qin/Melvin/"
  }
};

// ============================================================================
// Module: profile.ts
// ============================================================================

export const MelvinQinProfile = {
  name: "Melvin Qin",
  type: "Opossum",
  passel: "Qin",
  compact: true,
  isCrafted: true,
  gender: "Male" as const,
  sex: "Jack",
  shoulderHeight: "3.5 feet",
  shoulderHeightInches: 42.0,
  bodyLength: "5 feet and 8 inches",
  bodyLengthInches: 68.0,
  bodyWidthInches: 34.0,
  headWidthInches: 32.0,
  headHeightInches: 30.0,
  headOrientation: "perched forward with inquisitive focus in standard natural orientation",
  color: {
    base: "Light-tan",
    hex: "#D2B48C"
  },
  skinColor: "Peach with a yellowish hue",
  skinHex: "#FFE8CC",
  furryFace: {
    isFurry: true,
    percentage: 50
  },
  noseColor: "Brown",
  noseHex: "#8B4513",
  tail: {
    color: "Brown",
    hex: "#8B4513",
    length: "Conventional"
  },
  eyeColor: "Dark-Green",
  eyeHex: "#006400",
  earColor: {
    outer: "Red",
    outerHex: "#DC2626",
    inner: "Brown",
    innerHex: "#8B4513"
  },
  earOrientation: "Downward, side oriented like a dog of certain breed",
  earLength: "Conventional",
  pawColor: "White",
  pawHex: "#FFFFFF",
  pawPadColor: "Peach",
  pawPadHex: "#FFEDD5",
  accessories: "None",
  religion: "Shintoism only",
  ethnicity: "Japanese/American",
  babylonFree: true,
  likes: [
    "Americana",
    "People",
    "Travel",
    "Automobiles/vehicles",
    "Model vehicle collecting",
    "Japanese culture",
    "Texas hospitality"
  ]
};

// ============================================================================
// Module: Sounds/index.tsx
// ============================================================================

export function playMelvinQinBark(ctx?: AudioContext, _isRetro: boolean = false, dest?: AudioNode) {
  try {
    const audioCtx = ctx || (typeof window !== "undefined" && ((window as any).AudioContext || (window as any).webkitAudioContext) ? new ((window as any).AudioContext || (window as any).webkitAudioContext)() : null);
    if (!audioCtx) return;
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    const output = dest || audioCtx.destination;
    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.exponentialRampToValueAtTime(105, now + 0.14);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.24, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    osc.connect(gain);
    gain.connect(output);

    osc.start(now);
    osc.stop(now + 0.14);
  } catch (e) {
    console.warn("Melvin Qin vocal bark synthesis failed gracefully:", e);
  }
}

export const MelvinQinSounds = {
  playChatter: playMelvinQinBark
};

// ============================================================================
// Module: index.ts
// ============================================================================

export const MelvinQinOpossum: OpossumCharacter = {
  id: OpossumId.MELVIN_QIN,
  name: "Melvin Qin",
  width: 34,
  length: 68,
  headWidth: 32,
  headHeight: 30,
  shoulderHeight: "3.5 feet",
  color: "Light-tan",
  eyeColor: "Dark-Green",
  noseColor: "Brown",
  tailColor: "Brown",
  innerEarColor: "Brown",
  gender: "Male",
  sex: "Jack",
  headOrientation: "perched forward with inquisitive focus in standard natural orientation",
  description: MELVIN_QIN_DESCRIPTION,
  playChatter: playMelvinQinBark
};

export const MelvinQin = {
  ...MelvinQinProfile,
  description: MELVIN_QIN_DESCRIPTION,
  dimensions: MELVIN_QIN_DIMENSIONS,
  general: MelvinQinGeneral,
  parts,
  sounds: MelvinQinSounds,
  character: MelvinQinOpossum
};

export default MelvinQinOpossum;

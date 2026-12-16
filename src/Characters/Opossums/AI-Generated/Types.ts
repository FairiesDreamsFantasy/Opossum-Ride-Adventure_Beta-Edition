/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type OpossumSex = "Jill" | "Jack";
export type OpossumTab = "PUBLIC_DOMAIN" | "CRAFTED_INSPIRED" | "NATURE_INSPIRED";

export interface AIOpossumBiometrics {
  bodyWidthInches: number;
  bodyLengthInches: number;
  headWidthInches: number;
  headHeightInches: number;
  shoulderHeightInches: number;
}

export interface AIOpossumBiometricMinimums {
  minShoulderHeightInches: number;
  minBodyLengthInches: number;
  minBodyWidthInches: number;
  minHeadWidthInches: number;
  minHeadHeightInches: number;
  minScale: number;
}

export interface AIOpossum {
  id: string;
  name: string;
  sex: OpossumSex;
  isPaid: boolean;
  isPrototype?: boolean;
  size: number;
  color: string;
  colorHex?: string;
  furType: "Furry" | "Smooth";
  faceType: "Furry" | "Non-Furry";
  accessories: string[];
  skinTone: "Light" | "Dark";
  earColor: string;
  earColorHex?: string;
  tailColor: string;
  tailColorHex?: string;
  noseColor: string;
  noseColorHex?: string;
  eyeColor: string;
  eyeColorHex?: string;
  innerEarColor: string;
  innerEarColorHex?: string;
  pattern?: string;
  rides: number;
  description: string;
  vocalSource: "Local Synthesizer" | "Cloud Network Synthesis";

  // Computed or AI-synthesized biometric dimensions (in inches)
  bodyWidthInches?: number;
  bodyLengthInches?: number;
  headWidthInches?: number;
  headHeightInches?: number;
  shoulderHeightInches?: number;

  // Custom presets for Free/Paid Jacks & Jills
  neckRibbonColor?: string;
  sizeCategory?: "Small" | "Medium" | "Large" | "Extra-Large";
  earSize?: "Small" | "Medium" | "Large";
  furryFacePercent?: number; // 0% to 100%
  eyebrows?: string;
  snoutLength?: "Standard" | "Long" | "Short";
  hasJewellery?: boolean;
  animationStyle?: "Standard Opossum" | "Dynamic Scurry";
}

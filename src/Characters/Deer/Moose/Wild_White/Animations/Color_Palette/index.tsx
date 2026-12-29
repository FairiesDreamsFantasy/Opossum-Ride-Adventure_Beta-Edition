/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Authentic Color Palettes for the 32 Malicious Wild White Moose (Unnamed):
 * - White coat across all 32
 * - Cows (Female): Pink 10% muzzle tip, Pink hooves, No antlers
 * - Bulls (Male): Brown 10% muzzle tip, Black hooves, Bright cream antlers
 */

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

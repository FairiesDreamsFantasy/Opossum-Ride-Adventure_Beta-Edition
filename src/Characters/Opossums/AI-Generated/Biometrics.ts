/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AIOpossum, AIOpossumBiometricMinimums, AIOpossumBiometrics, OpossumSex } from "./Types";

/**
 * Canonical non-negotiable biometric baselines and floor invariants for AI-generated opossums.
 * Prevents Gemini or cached prototypes from drifting into tiny/undersized marsupials.
 *
 * - Jills: Minimum 5 feet (60 inches) shoulder height & minimum 7 feet (84 inches) body length.
 * - Jacks: Minimum 3 feet (36 inches) shoulder height & proportional compact minimum 58 inches length.
 */
export const AI_OPOSSUM_BASE_DIMENSIONS = {
  JILL: {
    bodyWidthInches: 41.5,
    bodyLengthInches: 92.0,
    headWidthInches: 39.5,
    headHeightInches: 41.5,
    shoulderHeightInches: 68.5
  },
  JACK: {
    bodyWidthInches: 39.0,
    bodyLengthInches: 82.0,
    headWidthInches: 37.5,
    headHeightInches: 39.5,
    shoulderHeightInches: 60.0
  }
} as const;

export const AI_OPOSSUM_BIOMETRIC_MINIMUMS: Record<OpossumSex, AIOpossumBiometricMinimums> = {
  Jill: {
    minShoulderHeightInches: 60.0, // 5 feet
    minBodyLengthInches: 84.0,     // 7 feet
    minBodyWidthInches: 36.0,      // 3 feet
    minHeadWidthInches: 35.0,
    minHeadHeightInches: 36.0,
    minScale: 0.92
  },
  Jack: {
    minShoulderHeightInches: 36.0, // 3 feet
    minBodyLengthInches: 58.0,     // 4 feet 10 inches (matches compact Jack floor)
    minBodyWidthInches: 28.0,
    minHeadWidthInches: 26.0,
    minHeadHeightInches: 27.0,
    minScale: 0.60
  }
};

export const AI_OPOSSUM_MAX_SCALE = 1.45;

export function getBiometricMinimumsForSex(sex: OpossumSex): AIOpossumBiometricMinimums {
  return sex === "Jack" ? AI_OPOSSUM_BIOMETRIC_MINIMUMS.Jack : AI_OPOSSUM_BIOMETRIC_MINIMUMS.Jill;
}

/**
 * Derives scaled morphometrics guaranteed to honor Jill/Jack biological minimums.
 */
export function deriveAIOpossumBiometrics(
  sex: OpossumSex,
  rawScale: number = 1.0,
  snout: "Standard" | "Long" | "Short" = "Standard",
  aspectOffset: number = 1.0
): AIOpossumBiometrics {
  const mins = getBiometricMinimumsForSex(sex);
  const base = sex === "Jack" ? AI_OPOSSUM_BASE_DIMENSIONS.JACK : AI_OPOSSUM_BASE_DIMENSIONS.JILL;
  const safeScale = Math.max(mins.minScale, Math.min(AI_OPOSSUM_MAX_SCALE, Number.isFinite(rawScale) ? rawScale : 1.0));
  const safeAspect = Math.max(0.88, Math.min(1.12, Number.isFinite(aspectOffset) ? aspectOffset : 1.0));
  const snoutFactor = snout === "Long" ? 1.12 : snout === "Short" ? 0.88 : 1.0;

  const shoulderHeightInches = Math.max(
    mins.minShoulderHeightInches,
    Number((base.shoulderHeightInches * safeScale).toFixed(1))
  );
  const bodyLengthInches = Math.max(
    mins.minBodyLengthInches,
    Number((base.bodyLengthInches * safeScale * (2 - safeAspect * 0.96)).toFixed(1))
  );
  const bodyWidthInches = Math.max(
    mins.minBodyWidthInches,
    Number((base.bodyWidthInches * safeScale * safeAspect).toFixed(1))
  );
  const headWidthInches = Math.max(
    mins.minHeadWidthInches,
    Number((base.headWidthInches * safeScale).toFixed(1))
  );
  const headHeightInches = Math.max(
    mins.minHeadHeightInches,
    Number((base.headHeightInches * safeScale * snoutFactor).toFixed(1))
  );

  return {
    bodyWidthInches,
    bodyLengthInches,
    headWidthInches,
    headHeightInches,
    shoulderHeightInches
  };
}

/**
 * Clamps and repairs any AIOpossum record (from Gemini, prototypes, drift fallback, or localStorage)
 * so its physical measurements and scale factor never drift below sex-specific floors.
 */
export function enforceAIOpossumBiometrics<T extends AIOpossum>(opossum: T): T {
  const sex: OpossumSex = opossum.sex === "Jack" ? "Jack" : "Jill";
  const mins = getBiometricMinimumsForSex(sex);
  const snout: "Standard" | "Long" | "Short" =
    opossum.snoutLength === "Long" || opossum.snoutLength === "Short" ? opossum.snoutLength : "Standard";

  const requestedScale = typeof opossum.size === "number" && Number.isFinite(opossum.size) && opossum.size > 0
    ? opossum.size
    : 1.0;
  const clampedScale = Math.max(mins.minScale, Math.min(AI_OPOSSUM_MAX_SCALE, requestedScale));
  const derived = deriveAIOpossumBiometrics(sex, clampedScale, snout, 1.0);

  const shoulderHeightInches = Math.max(
    mins.minShoulderHeightInches,
    typeof opossum.shoulderHeightInches === "number" && Number.isFinite(opossum.shoulderHeightInches)
      ? Number(opossum.shoulderHeightInches.toFixed(1))
      : derived.shoulderHeightInches
  );

  const bodyLengthInches = Math.max(
    mins.minBodyLengthInches,
    typeof opossum.bodyLengthInches === "number" && Number.isFinite(opossum.bodyLengthInches)
      ? Number(opossum.bodyLengthInches.toFixed(1))
      : derived.bodyLengthInches
  );

  const bodyWidthInches = Math.max(
    mins.minBodyWidthInches,
    typeof opossum.bodyWidthInches === "number" && Number.isFinite(opossum.bodyWidthInches)
      ? Number(opossum.bodyWidthInches.toFixed(1))
      : derived.bodyWidthInches
  );

  const headWidthInches = Math.max(
    mins.minHeadWidthInches,
    typeof opossum.headWidthInches === "number" && Number.isFinite(opossum.headWidthInches)
      ? Number(opossum.headWidthInches.toFixed(1))
      : derived.headWidthInches
  );

  const headHeightInches = Math.max(
    mins.minHeadHeightInches,
    typeof opossum.headHeightInches === "number" && Number.isFinite(opossum.headHeightInches)
      ? Number(opossum.headHeightInches.toFixed(1))
      : derived.headHeightInches
  );

  // Align scale factor cleanly if previous scale conflicted with floor measurements
  const baseShoulder = sex === "Jack" ? AI_OPOSSUM_BASE_DIMENSIONS.JACK.shoulderHeightInches : AI_OPOSSUM_BASE_DIMENSIONS.JILL.shoulderHeightInches;
  const minEffectiveScale = Math.max(mins.minScale, Number((shoulderHeightInches / baseShoulder).toFixed(2)));
  const normalizedScale = Number(Math.max(clampedScale, Math.min(AI_OPOSSUM_MAX_SCALE, minEffectiveScale)).toFixed(2));

  const sizeCategory: AIOpossum["sizeCategory"] =
    normalizedScale < 0.92
      ? "Small"
      : normalizedScale < 1.08
      ? "Medium"
      : normalizedScale < 1.24
      ? "Large"
      : "Extra-Large";

  return {
    ...opossum,
    sex,
    size: normalizedScale,
    sizeCategory: opossum.sizeCategory && normalizedScale >= mins.minScale ? opossum.sizeCategory : sizeCategory,
    bodyWidthInches,
    bodyLengthInches,
    headWidthInches,
    headHeightInches,
    shoulderHeightInches
  };
}

export function formatInchesToFeetAndInches(totalInches: number): string {
  const safe = Math.max(0, Number.isFinite(totalInches) ? totalInches : 0);
  let feet = Math.floor(safe / 12);
  let rem = Number((safe - feet * 12).toFixed(1));
  if (rem >= 12) {
    feet += 1;
    rem = 0;
  }
  const remLabel = Number.isInteger(rem) ? `${rem}` : rem.toFixed(1);
  return `${feet} feet and ${remLabel} inches`;
}

export function formatInchesCompact(totalInches: number): string {
  const safe = Math.max(0, Number.isFinite(totalInches) ? totalInches : 0);
  let feet = Math.floor(safe / 12);
  let rem = Number((safe - feet * 12).toFixed(1));
  if (rem >= 12) {
    feet += 1;
    rem = 0;
  }
  const remLabel = Number.isInteger(rem) ? `${rem}` : rem.toFixed(1);
  return `${feet}'${remLabel}" (${safe.toFixed(1)} in)`;
}

export function calculateAIOpossumRiderCapacity(
  shoulderHeightInches: number,
  bodyLengthInches: number
): { maxRiderInches: number; label: string } {
  // Larger Jills accommodate taller riders (~75+ in), while 36" Jacks match compact riders (~52.44 in)
  const heightRatio = Math.max(36, shoulderHeightInches) / 63.0;
  const lengthRatio = Math.max(58, bodyLengthInches) / 86.0;
  const scaleFactor = Math.min(1.15, (heightRatio * 0.65 + lengthRatio * 0.35));
  const maxRiderInches = Number(Math.max(52.44, Math.min(84.0, 75.0 * scaleFactor)).toFixed(2));
  return {
    maxRiderInches,
    label: formatInchesToFeetAndInches(maxRiderInches)
  };
}

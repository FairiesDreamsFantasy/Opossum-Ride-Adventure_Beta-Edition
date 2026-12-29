/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Canonical 32-Variant Cohort of Unnamed Malicious Wild White Moose
 * (16 Cows + 16 Bulls):
 * - All 32 are wild moose without names (name === "", mooseName === "", isWildMoose === true)
 * - All 32 have pure white fur and 10% muzzle tips from the tip of the snout
 * - All 16 Cows have pink 10% muzzle tips, pink hooves, and no antlers
 * - All 16 Bulls have brown 10% muzzle tips, black hooves, and bright cream antlers
 */

import { WILD_WHITE_BULL_PALETTE, WILD_WHITE_COW_PALETTE } from "../Animations/Color_Palette";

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

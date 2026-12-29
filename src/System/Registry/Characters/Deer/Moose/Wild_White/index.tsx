/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import {
  WILD_WHITE_MALICIOUS_MOOSE_COHORT,
  WILD_WHITE_COHORT_TOTAL,
  WILD_WHITE_COW_COUNT,
  WILD_WHITE_BULL_COUNT,
  WILD_WHITE_COW_PALETTE,
  WILD_WHITE_BULL_PALETTE,
  WILD_WHITE_MALICIOUS_MOOSE_DESCRIPTION,
  WildWhiteMaliciousMooseVariant,
  getWildWhiteMaliciousMooseById,
  getWildWhiteMaliciousMooseByIndex
} from "../../../../../../Characters/Deer/Moose/Wild_White";

export const WILD_WHITE_MALICIOUS_MOOSE_REGISTRY: readonly WildWhiteMaliciousMooseVariant[] =
  WILD_WHITE_MALICIOUS_MOOSE_COHORT;

export function validateWildWhiteMooseCohortIntegrity(): boolean {
  if (WILD_WHITE_MALICIOUS_MOOSE_REGISTRY.length !== 32) {
    throw new Error(`Expected 32 wild white malicious moose, got ${WILD_WHITE_MALICIOUS_MOOSE_REGISTRY.length}`);
  }
  const cows = WILD_WHITE_MALICIOUS_MOOSE_REGISTRY.filter((m) => m.mooseType === "Cow");
  const bulls = WILD_WHITE_MALICIOUS_MOOSE_REGISTRY.filter((m) => m.mooseType === "Bull");
  if (cows.length !== 16 || bulls.length !== 16) {
    throw new Error(`Expected 16 Cows and 16 Bulls, got Cows=${cows.length}, Bulls=${bulls.length}`);
  }
  for (const moose of WILD_WHITE_MALICIOUS_MOOSE_REGISTRY) {
    if (moose.name !== "" || moose.mooseName !== "" || !moose.isWildMoose || moose.isRiddenByMonkey) {
      throw new Error(`Wild white moose ${moose.variantId} violated unnamed unmounted invariant`);
    }
    if (moose.coatColorName !== "White" || moose.muzzleTipPercentage !== 10) {
      throw new Error(`Wild white moose ${moose.variantId} violated white coat / 10% muzzle tip invariant`);
    }
    if (moose.mooseType === "Cow") {
      if (moose.muzzleTipColorName !== "Pink" || moose.hoofColorName !== "Pink" || moose.hasAntlers) {
        throw new Error(`Cow ${moose.variantId} must have pink 10% muzzle tip, pink hooves, and no antlers`);
      }
    } else {
      if (moose.muzzleTipColorName !== "Brown" || moose.hoofColorName !== "Black" || !moose.hasAntlers || moose.antlerColorName !== "Bright Cream") {
        throw new Error(`Bull ${moose.variantId} must have brown 10% muzzle tip, black hooves, and bright cream antlers`);
      }
    }
  }
  return true;
}

export const SystemRegistryWildWhiteMooseCohort = {
  id: "wild_white_malicious_moose_cohort",
  displayName: "Wild White Malicious Moose Cohort (32 Unnamed Variants)",
  registryKey: "character.deer.moose.wild_white_malicious",
  category: "Deer / Moose Characters (Wild Unnamed Malicious)",
  totalCount: WILD_WHITE_COHORT_TOTAL,
  cowCount: WILD_WHITE_COW_COUNT,
  bullCount: WILD_WHITE_BULL_COUNT,
  description: WILD_WHITE_MALICIOUS_MOOSE_DESCRIPTION,
  palettes: {
    cow: WILD_WHITE_COW_PALETTE,
    bull: WILD_WHITE_BULL_PALETTE
  },
  variants: WILD_WHITE_MALICIOUS_MOOSE_REGISTRY,
  getById: getWildWhiteMaliciousMooseById,
  getByIndex: getWildWhiteMaliciousMooseByIndex,
  validateIntegrity: validateWildWhiteMooseCohortIntegrity
};

export const WildWhiteMooseRegistry = SystemRegistryWildWhiteMooseCohort;
export default SystemRegistryWildWhiteMooseCohort;

/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { WILD_WHITE_COHORT_TOTAL, WILD_WHITE_COW_COUNT, WILD_WHITE_BULL_COUNT } from "../General";

export const WILD_WHITE_MALICIOUS_MOOSE_DESCRIPTION = {
  cohortTitle: "Wild White Malicious Moose Cohort",
  totalCount: WILD_WHITE_COHORT_TOTAL,
  cowCount: WILD_WHITE_COW_COUNT,
  bullCount: WILD_WHITE_BULL_COUNT,
  isUnnamedWildCohort: true,
  commonTraits: [
    "Unmounted, unnamed wild moose (no personal names)",
    "Pure white coat across all 32 moose",
    "Front 10% muzzle tip from the tip of the snout",
    "Heightened malicious territorial charge aggression"
  ],
  cowTraits: [
    "White fur coat",
    "Pink muzzle tip covering 10% from the tip of the snout (strictly females only)",
    "Pink cloven hooves",
    "Antlerless cow moose profile"
  ],
  bullTraits: [
    "White fur coat",
    "Brown muzzle tip covering 10% from the tip of the snout",
    "Black cloven hooves",
    "Bright cream antlers"
  ]
} as const;

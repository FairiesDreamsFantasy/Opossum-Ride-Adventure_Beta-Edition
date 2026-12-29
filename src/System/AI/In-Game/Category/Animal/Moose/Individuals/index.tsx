/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Registry & Resolver for Individual Named Moose AI Modules.
 * Connects every crafted active moose (Angelica, Balthazar, Darrell, Ethan, Omarosa, Payton, Rebecca, Susanna-Belili)
 * to its dedicated ethology module, generates deterministic biomechanics for additional Babylon-named moose,
 * and routes all unnamed wild moose to WildBullMooseAI / WildCowMooseAI.
 */

import { IndividualMooseAIProfile } from "./types";
import { ANGELICA_MOOSE_AI } from "./Angelica";
import { BALTHAZAR_MOOSE_AI } from "./Balthazar";
import { DARRELL_MOOSE_AI } from "./Darrell";
import { ETHAN_MOOSE_AI } from "./Ethan";
import { OMAROSA_MOOSE_AI } from "./Omarosa";
import { PAYTON_MOOSE_AI } from "./Payton";
import { REBECCA_MOOSE_AI } from "./Rebecca";
import { SUSANNA_BELILI_MOOSE_AI } from "./Susanna_Belili";
import { WildBullMooseAI, WildCowMooseAI, resolveWildWhiteMaliciousMooseAI } from "../Wild";
import { getDeterministicSeed } from "../../../../../../Utilities/General";

export * from "./types";
export { ANGELICA_MOOSE_AI } from "./Angelica";
export { BALTHAZAR_MOOSE_AI } from "./Balthazar";
export { DARRELL_MOOSE_AI } from "./Darrell";
export { ETHAN_MOOSE_AI } from "./Ethan";
export { OMAROSA_MOOSE_AI } from "./Omarosa";
export { PAYTON_MOOSE_AI } from "./Payton";
export { REBECCA_MOOSE_AI } from "./Rebecca";
export { SUSANNA_BELILI_MOOSE_AI } from "./Susanna_Belili";

export const INDIVIDUAL_MOOSE_AI_REGISTRY: Readonly<Record<string, IndividualMooseAIProfile>> = {
  angelica: ANGELICA_MOOSE_AI,
  balthazar: BALTHAZAR_MOOSE_AI,
  darrell: DARRELL_MOOSE_AI,
  ethan: ETHAN_MOOSE_AI,
  omarosa: OMAROSA_MOOSE_AI,
  payton: PAYTON_MOOSE_AI,
  rebecca: REBECCA_MOOSE_AI,
  "susanna-belili": SUSANNA_BELILI_MOOSE_AI,
  susanna_belili: SUSANNA_BELILI_MOOSE_AI,
  susanna: SUSANNA_BELILI_MOOSE_AI
};

const dynamicNamedCache = new Map<string, IndividualMooseAIProfile>();

/**
 * Resolves the exact Individual Moose AI module for a given opponent.
 * Never returns undefined or a stub.
 */
export function resolveIndividualMooseAI(
  mooseName: string | undefined,
  mooseType: "Bull" | "Cow",
  isWildMoose?: boolean,
  wildWhiteVariantId?: string,
  wildMooseCohort?: "standard" | "malicious_white"
): IndividualMooseAIProfile {
  const normalized = (mooseName || "").trim().toLowerCase();
  if (isWildMoose || !normalized) {
    if (wildWhiteVariantId || wildMooseCohort === "malicious_white") {
      return resolveWildWhiteMaliciousMooseAI(wildWhiteVariantId, mooseType);
    }
    return mooseType === "Bull" ? WildBullMooseAI : WildCowMooseAI;
  }

  const exact = INDIVIDUAL_MOOSE_AI_REGISTRY[normalized];
  if (exact) {
    return exact;
  }

  // Deterministic individualized profile for additional named arena moose
  const cacheKey = `${normalized}:${mooseType}`;
  const cached = dynamicNamedCache.get(cacheKey);
  if (cached) return cached;

  const seed = getDeterministicSeed(normalized);
  const template = mooseType === "Bull" ? ETHAN_MOOSE_AI : OMAROSA_MOOSE_AI;
  const variance = ((seed % 100) / 100) - 0.5; // -0.5 .. +0.49

  const derived: IndividualMooseAIProfile = {
    ...template,
    id: `named_${normalized.replace(/[^a-z0-9]+/g, "_")}`,
    name: mooseName || template.name,
    mooseType,
    isWildProfile: false,
    shoulderHeightM: Number((template.shoulderHeightM + variance * 0.14).toFixed(3)),
    massKg: Math.round(template.massKg + variance * 45),
    baseTrotSpeed: Number((template.baseTrotSpeed + variance * 0.7).toFixed(2)),
    maxChargeSpeed: Number((template.maxChargeSpeed + variance * 1.4).toFixed(2)),
    baseAggression: Math.max(0.25, Math.min(0.75, template.baseAggression + variance * 0.16)),
    acousticSensitivity: Math.max(0.4, Math.min(0.92, template.acousticSensitivity + variance * 0.15)),
    swerveSkill: Math.max(0.45, Math.min(0.9, template.swerveSkill - variance * 0.12)),
    leapAgility: Math.max(0.45, Math.min(0.86, template.leapAgility + variance * 0.14)),
    aquaticAffinity: Math.max(0.55, Math.min(0.95, template.aquaticAffinity + variance * 0.12))
  };

  dynamicNamedCache.set(cacheKey, derived);
  return derived;
}

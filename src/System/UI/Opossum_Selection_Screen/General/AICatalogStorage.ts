/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AIOpossum } from "../../../../Characters/Opossums/AI-Generated/Types";
import { resolveOpossumColorHex } from "../../../../Characters/Opossums/AI-Generated/ColorPalette";
import {
  deriveAIOpossumBiometrics,
  enforceAIOpossumBiometrics
} from "../../../../Characters/Opossums/AI-Generated/Biometrics";

export const OPOSSUM_AI_STORAGE_KEY = "OPOSSUM_AI_GENERATED_CATALOG";
export const OPOSSUM_AI_CATALOG_SYNC_EVENT = "OPOSSUM_AI_CATALOG_SYNC";

export const LEGACY_HARDCODED_PROTOTYPE_IDS = new Set([
  "proto-jill-luna",
  "proto-jack-buster",
  "proto-jill-hazel",
  "proto-jack-jasper"
]);

/**
 * Hydrates raw catalog items, resolving hex colors and clamping every Jill/Jack
 * up to mandatory biological minimum dimensions so stale small cached opossums cannot persist.
 */
export function hydrateOpossumCatalog(rawList: any[]): AIOpossum[] {
  return rawList.map((rawOp, idx) => {
    const sex = rawOp?.sex === "Jack" ? "Jack" : "Jill";
    const scale = typeof rawOp?.size === "number" ? rawOp.size : 1.0;
    const snout: "Standard" | "Long" | "Short" =
      rawOp?.snoutLength === "Long" || rawOp?.snoutLength === "Short" ? rawOp.snoutLength : "Standard";
    const fallbackBio = deriveAIOpossumBiometrics(sex, scale, snout, 1.0);

    const hydrated: AIOpossum = {
      ...rawOp,
      id: String(rawOp?.id || `op-${Date.now()}-${idx}`),
      name: String(rawOp?.name || "Synthesized Opossum"),
      sex,
      isPaid: Boolean(rawOp?.isPaid),
      size: scale,
      color: String(rawOp?.color || "Soft Silver"),
      colorHex: resolveOpossumColorHex(rawOp?.color, rawOp?.colorHex),
      furType: rawOp?.furType === "Smooth" ? "Smooth" : "Furry",
      faceType: rawOp?.faceType === "Non-Furry" ? "Non-Furry" : "Furry",
      accessories: Array.isArray(rawOp?.accessories) ? rawOp.accessories : [],
      skinTone: rawOp?.skinTone === "Dark" ? "Dark" : "Light",
      earColor: String(rawOp?.earColor || (sex === "Jack" ? "Charcoal" : "Blush Pink")),
      earColorHex: resolveOpossumColorHex(rawOp?.earColor, rawOp?.earColorHex),
      innerEarColor: String(rawOp?.innerEarColor || "Blush Pink"),
      innerEarColorHex: resolveOpossumColorHex(rawOp?.innerEarColor, rawOp?.innerEarColorHex),
      tailColor: String(rawOp?.tailColor || "Rose Pink"),
      tailColorHex: resolveOpossumColorHex(rawOp?.tailColor, rawOp?.tailColorHex),
      noseColor: String(rawOp?.noseColor || "Soft Pink"),
      noseColorHex: resolveOpossumColorHex(rawOp?.noseColor, rawOp?.noseColorHex),
      eyeColor: String(rawOp?.eyeColor || "Deep Blue"),
      eyeColorHex: resolveOpossumColorHex(rawOp?.eyeColor, rawOp?.eyeColorHex),
      rides: typeof rawOp?.rides === "number" ? rawOp.rides : 0,
      description: String(rawOp?.description || "A dynamically synthesized open-source opossum companion."),
      vocalSource: rawOp?.vocalSource === "Local Synthesizer" ? "Local Synthesizer" : "Cloud Network Synthesis",
      bodyWidthInches: typeof rawOp?.bodyWidthInches === "number" ? rawOp.bodyWidthInches : fallbackBio.bodyWidthInches,
      bodyLengthInches: typeof rawOp?.bodyLengthInches === "number" ? rawOp.bodyLengthInches : fallbackBio.bodyLengthInches,
      headWidthInches: typeof rawOp?.headWidthInches === "number" ? rawOp.headWidthInches : fallbackBio.headWidthInches,
      headHeightInches: typeof rawOp?.headHeightInches === "number" ? rawOp.headHeightInches : fallbackBio.headHeightInches,
      shoulderHeightInches:
        typeof rawOp?.shoulderHeightInches === "number" ? rawOp.shoulderHeightInches : fallbackBio.shoulderHeightInches
    };

    return enforceAIOpossumBiometrics(hydrated);
  });
}

export function loadSavedOpossumCatalog(): AIOpossum[] | null {
  try {
    const saved = localStorage.getItem(OPOSSUM_AI_STORAGE_KEY);
    if (!saved) return null;
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed) || parsed.length === 0) return null;

    const withoutLegacyClones = parsed.filter((op: any) => !LEGACY_HARDCODED_PROTOTYPE_IDS.has(op?.id));
    if (withoutLegacyClones.length === 0) return null;
    return hydrateOpossumCatalog(withoutLegacyClones);
  } catch (e) {
    console.warn("Could not parse saved AI opossum catalog:", e);
    return null;
  }
}

export function saveOpossumCatalog(opossums: AIOpossum[]): void {
  try {
    localStorage.setItem(OPOSSUM_AI_STORAGE_KEY, JSON.stringify(opossums));
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(OPOSSUM_AI_CATALOG_SYNC_EVENT, { detail: opossums }));
    }
  } catch (e) {
    console.warn("Failed to persist AI opossum catalog:", e);
  }
}

export function clearSavedOpossumCatalog(): void {
  try {
    localStorage.removeItem(OPOSSUM_AI_STORAGE_KEY);
  } catch {
    // Ignore storage quota / sandbox restrictions
  }
}

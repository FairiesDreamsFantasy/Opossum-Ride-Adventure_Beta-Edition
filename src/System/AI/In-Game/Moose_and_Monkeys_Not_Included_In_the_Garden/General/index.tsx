/**
 * Scientific rules for arena opponent filtering.
 * Monkeys riding moose are strictly excluded from Garden arenas and reserved for
 * Forest, Mountains, and Cave arenas to conserve resources and preserve garden peacefulness.
 */

import { PlaceResolver } from "../../../../Engine/Resolver";
import { isAridOrVolcanicPlace } from "../../Category/Animal/Moose/Thermodynamics";

export const MOOSE_ALLOWED_PLACES = ["forest", "mountains", "cave"] as const;

export type AllowedMoosePlace = typeof MOOSE_ALLOWED_PLACES[number];

function isVolcanicOrLavaPlace(placeId: string, levelName?: string): boolean {
  const combined = `${placeId || ""} ${levelName || ""}`.toLowerCase();
  return combined.includes("lava") || combined.includes("caldera") || combined.includes("volcan");
}

function isSanctuaryOrInterior(placeId: string, levelName?: string): boolean {
  const normalized = (placeId || "").toLowerCase().trim();
  const combined = `${normalized} ${(levelName || "").toLowerCase()}`;
  if (
    normalized === "generic" ||
    normalized === "floor_foyer" ||
    normalized === "stone_corridor" ||
    normalized.includes("garden") ||
    normalized.includes("butterfly_sanctuary") ||
    normalized.includes("sanctuary") ||
    normalized.includes("tea_room") ||
    normalized.includes("kitchen") ||
    normalized.includes("bedroom") ||
    normalized.includes("bathroom") ||
    normalized.includes("hallway") ||
    normalized.includes("foyer") ||
    normalized.includes("manor") ||
    combined.includes("butterfly sanctuary") ||
    combined.includes("zen stone garden")
  ) {
    return true;
  }
  return false;
}

/**
 * Validates if the given place ID is allowed to spawn or contain moose (mounted or wild).
 * Excludes peaceful sanctuaries, manor interiors, deserts, volcanic calderas, and torrid AI-generated climates.
 */
export function isMooseAllowedInPlace(placeId: string, levelName?: string): boolean {
  if (!placeId) return false;
  const normalized = placeId.toLowerCase().trim();
  if (isSanctuaryOrInterior(normalized, levelName)) return false;
  if (isAridOrVolcanicPlace(normalized, levelName)) return false;
  return PlaceResolver.isEnemyAllowed(normalized);
}

/**
 * Validates if the given place ID is allowed to contain monkeys (mounted or loose desert/field monkeys).
 * Allows arid-adapted desert monkeys while excluding volcanic/lava heat, peaceful sanctuaries, and manor interiors.
 */
export function isMonkeyAllowedInPlace(placeId: string, levelName?: string): boolean {
  if (!placeId) return false;
  const normalized = placeId.toLowerCase().trim();
  if (isSanctuaryOrInterior(normalized, levelName)) return false;
  if (isVolcanicOrLavaPlace(normalized, levelName)) return false;
  if (isAridOrVolcanicPlace(normalized, levelName)) return true;
  return PlaceResolver.isEnemyAllowed(normalized);
}

/**
 * Validates if the given place ID is allowed to spawn or contain monkeys riding moose.
 * Delegates to isMooseAllowedInPlace so desert/volcanic climates and peaceful gardens stay moose-free.
 */
export function isMooseAndMonkeysAllowedInPlace(placeId: string, levelName?: string): boolean {
  return isMooseAllowedInPlace(placeId, levelName);
}

/**
 * Checks if a specific level within an allowed arena is configured for an active hotspot event.
 */
export function isMooseHotspotLevel(placeId: string, levelId: number, levelName?: string): boolean {
  if (!placeId || levelId <= 0) return false;
  const normalized = placeId.toLowerCase().trim();

  if (!isMooseAllowedInPlace(normalized, levelName)) return false;

  if (normalized === "forest" && levelId >= 1) return true;
  if (
    normalized === "mountains" ||
    normalized === "cave" ||
    normalized === "gold_mine" ||
    normalized === "the_grand_orchard" ||
    normalized === "crop_field" ||
    normalized === "farm" ||
    normalized === "plain" ||
    normalized.startsWith("ai_gen_")
  ) {
    return true;
  }

  return normalized.includes("forest") || normalized.includes("mountain") || normalized.includes("cave") || normalized.includes("mine") || normalized.includes("orchard") || normalized.includes("field") || normalized.includes("farm") || normalized.includes("plain") || normalized.includes("lake") || normalized.includes("river");
}


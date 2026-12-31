import {
  MOOSE_ALLOWED_PLACES,
  isMooseAllowedInPlace,
  isMonkeyAllowedInPlace,
  isMooseAndMonkeysAllowedInPlace,
  isMooseHotspotLevel
} from "./General";

export {
  MOOSE_ALLOWED_PLACES,
  isMooseAllowedInPlace,
  isMonkeyAllowedInPlace,
  isMooseAndMonkeysAllowedInPlace,
  isMooseHotspotLevel
};

/**
 * High-level AI decision engine for Moose & Monkey opponent allocation.
 */
export const MooseAndMonkeysArenaPolicy = {
  isAllowed: isMooseAndMonkeysAllowedInPlace,
  isMooseAllowed: isMooseAllowedInPlace,
  isMonkeyAllowed: isMonkeyAllowedInPlace,
  isHotspot: isMooseHotspotLevel,
  allowedPlaces: MOOSE_ALLOWED_PLACES
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * General utility functions for Rider Selection.
 */
export const calculateMaxOpossumWidth = (rider: any) => {
  const riderHeightInches =
    typeof rider?.heightInches === "number" && Number.isFinite(rider.heightInches)
      ? Math.max(48, Math.min(90, rider.heightInches))
      : 63;
  // Minimum giant saddle-bearer shoulder height scales proportionally (~1.0x rider height; >= 60in Jills)
  const requiredInches = Math.max(60, Math.round(riderHeightInches));
  return {
    feet: Math.floor(requiredInches / 12),
    inches: requiredInches % 12
  };
};

export const getRiderAestheticDescription = (rider: any) => {
  return `${rider?.name || "Rider"} features ${rider?.hair || "distinctive hair"} and is wearing ${rider?.outfit || "travel attire"}.`;
};

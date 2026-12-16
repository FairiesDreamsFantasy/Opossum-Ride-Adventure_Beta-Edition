import React from "react";
import { TwoFiftySixKDisplayOptics } from "./TwoFiftySixKDisplayOptics";

/**
 * 256K Quantum Cinematic Visuals Module (Resolution-Sorted)
 */
export const TwoFiftySixKVisualSystem = {
  getTwoFiftySixKSuffix: () => "@96x",
  isTwoFiftySixKEnabled: true,
  getOpticalTelemetry: (fovDeg?: number, refreshHz?: number) =>
    TwoFiftySixKDisplayOptics.getOpticalTelemetry(fovDeg, refreshHz),
  computeTilePartition: (maxHardwareTextureDim?: number) =>
    TwoFiftySixKDisplayOptics.computeTilePartition(maxHardwareTextureDim)
};

export const TwoFiftySixKContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="system-256k-visuals">{children}</div>;
};

export * from "./TwoFiftySixKDisplayOptics";

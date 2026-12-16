import React from "react";
import { OneTwentyEightKDisplayOptics } from "./OneTwentyEightKDisplayOptics";

/**
 * 128K Hyper Cinematic Visuals Module (Resolution-Sorted)
 */
export const OneTwentyEightKVisualSystem = {
  getOneTwentyEightKSuffix: () => "@48x",
  isOneTwentyEightKEnabled: true,
  getOpticalTelemetry: (fovDeg?: number, refreshHz?: number) =>
    OneTwentyEightKDisplayOptics.getOpticalTelemetry(fovDeg, refreshHz),
  computeTilePartition: (maxHardwareTextureDim?: number) =>
    OneTwentyEightKDisplayOptics.computeTilePartition(maxHardwareTextureDim)
};

export const OneTwentyEightKContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="system-128k-visuals">{children}</div>;
};

export * from "./OneTwentyEightKDisplayOptics";

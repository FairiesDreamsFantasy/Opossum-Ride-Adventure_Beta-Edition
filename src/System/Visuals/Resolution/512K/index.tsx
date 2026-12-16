import React from "react";
import { FiveTwelveKDisplayOptics } from "./FiveTwelveKDisplayOptics";

/**
 * 512K Cosmic Projection Visuals Module (Resolution-Sorted)
 */
export const FiveTwelveKVisualSystem = {
  getFiveTwelveKSuffix: () => "@192x",
  isFiveTwelveKEnabled: true,
  getOpticalTelemetry: (fovDeg?: number, refreshHz?: number) =>
    FiveTwelveKDisplayOptics.getOpticalTelemetry(fovDeg, refreshHz),
  computeTilePartition: (maxHardwareTextureDim?: number) =>
    FiveTwelveKDisplayOptics.computeTilePartition(maxHardwareTextureDim)
};

export const FiveTwelveKContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="system-512k-visuals">{children}</div>;
};

export * from "./FiveTwelveKDisplayOptics";

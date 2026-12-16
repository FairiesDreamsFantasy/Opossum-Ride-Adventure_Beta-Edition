import React from "react";
import { TenTwentyFourKDisplayOptics } from "./TenTwentyFourKDisplayOptics";

/**
 * 1024K Infinite Multiverse Visuals Module (Resolution-Sorted)
 */
export const TenTwentyFourKVisualSystem = {
  getTenTwentyFourKSuffix: () => "@384x",
  isTenTwentyFourKEnabled: true,
  getOpticalTelemetry: (fovDeg?: number, refreshHz?: number) =>
    TenTwentyFourKDisplayOptics.getOpticalTelemetry(fovDeg, refreshHz),
  computeTilePartition: (maxHardwareTextureDim?: number) =>
    TenTwentyFourKDisplayOptics.computeTilePartition(maxHardwareTextureDim)
};

export const TenTwentyFourKContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="system-1024k-visuals">{children}</div>;
};

export * from "./TenTwentyFourKDisplayOptics";

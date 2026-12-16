import React from "react";
import { ThirtyTwoKDisplayOptics } from "./ThirtyTwoKDisplayOptics";

/**
 * 32K Extreme Visuals Module (Resolution-Sorted)
 */
export const ThirtyTwoKVisualSystem = {
  getThirtyTwoKSuffix: () => "@12x",
  isThirtyTwoKEnabled: true,
  getOpticalTelemetry: (fovDeg?: number, refreshHz?: number) =>
    ThirtyTwoKDisplayOptics.getOpticalTelemetry(fovDeg, refreshHz),
  computeTilePartition: (maxHardwareTextureDim?: number) =>
    ThirtyTwoKDisplayOptics.computeTilePartition(maxHardwareTextureDim)
};

export const ThirtyTwoKContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="system-32k-visuals">{children}</div>;
};

export * from "./ThirtyTwoKDisplayOptics";

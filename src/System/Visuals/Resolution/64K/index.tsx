import React from "react";
import { SixtyFourKDisplayOptics } from "./SixtyFourKDisplayOptics";

/**
 * 64K Ultra Extreme Visuals Module (Resolution-Sorted)
 */
export const SixtyFourKVisualSystem = {
  getSixtyFourKSuffix: () => "@24x",
  isSixtyFourKEnabled: true,
  getOpticalTelemetry: (fovDeg?: number, refreshHz?: number) =>
    SixtyFourKDisplayOptics.getOpticalTelemetry(fovDeg, refreshHz),
  computeTilePartition: (maxHardwareTextureDim?: number) =>
    SixtyFourKDisplayOptics.computeTilePartition(maxHardwareTextureDim)
};

export const SixtyFourKContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="system-64k-visuals">{children}</div>;
};

export * from "./SixtyFourKDisplayOptics";

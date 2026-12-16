import React from "react";
import { SixteenKDisplayOptics } from "./SixteenKDisplayOptics";

/**
 * 16K Extreme Visuals Module (Resolution-Sorted)
 */
export const SixteenKVisualSystem = {
  getSixteenKSuffix: () => "@6x",
  isSixteenKEnabled: true,
  getOpticalTelemetry: (fovDeg?: number, refreshHz?: number) =>
    SixteenKDisplayOptics.getOpticalTelemetry(fovDeg, refreshHz),
  computeTilePartition: (maxHardwareTextureDim?: number) =>
    SixteenKDisplayOptics.computeTilePartition(maxHardwareTextureDim)
};

export const SixteenKContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="system-16k-visuals">{children}</div>;
};

export * from "./SixteenKDisplayOptics";

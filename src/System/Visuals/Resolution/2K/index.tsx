import React from "react";
import { TwoKDisplayOptics } from "./TwoKDisplayOptics";

/**
 * 2K QHD Visuals Module (Resolution-Sorted)
 */
export const TwoKVisualSystem = {
  getTwoKSuffix: () => "@1.5x",
  isTwoKEnabled: true,
  getOpticalTelemetry: (fovDeg?: number, refreshHz?: number) =>
    TwoKDisplayOptics.getOpticalTelemetry(fovDeg, refreshHz)
};

export const TwoKContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="system-2k-visuals">{children}</div>;
};

export * from "./TwoKDisplayOptics";

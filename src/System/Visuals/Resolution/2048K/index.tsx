import React from "react";
import { TwoThousandFortyEightKDisplayOptics } from "./TwoThousandFortyEightKDisplayOptics";

/**
 * 2048K Dimensional Matrix Visuals Module (Resolution-Sorted)
 */
export const TwoThousandFortyEightKVisualSystem = {
  getTwoThousandFortyEightKSuffix: () => "@768x",
  isTwoThousandFortyEightKEnabled: true,
  getOpticalTelemetry: (fovDeg?: number, refreshHz?: number) =>
    TwoThousandFortyEightKDisplayOptics.getOpticalTelemetry(fovDeg, refreshHz),
  computeTilePartition: (maxHardwareTextureDim?: number) =>
    TwoThousandFortyEightKDisplayOptics.computeTilePartition(maxHardwareTextureDim)
};

export const TwoThousandFortyEightKContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="system-2048k-visuals">{children}</div>;
};

export * from "./TwoThousandFortyEightKDisplayOptics";

import React from "react";
import { EightThousandOneHundredNinetyTwoKDisplayOptics } from "./EightThousandOneHundredNinetyTwoKDisplayOptics";

/**
 * 8192K Infinite Singularity Visuals Module (Resolution-Sorted)
 */
export const EightThousandOneHundredNinetyTwoKVisualSystem = {
  getEightThousandOneHundredNinetyTwoKSuffix: () => "@3072x",
  isEightThousandOneHundredNinetyTwoKEnabled: true,
  getOpticalTelemetry: (fovDeg?: number, refreshHz?: number) =>
    EightThousandOneHundredNinetyTwoKDisplayOptics.getOpticalTelemetry(fovDeg, refreshHz),
  computeTilePartition: (maxHardwareTextureDim?: number) =>
    EightThousandOneHundredNinetyTwoKDisplayOptics.computeTilePartition(maxHardwareTextureDim)
};

export const EightThousandOneHundredNinetyTwoKContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="system-8192k-visuals">{children}</div>;
};

export * from "./EightThousandOneHundredNinetyTwoKDisplayOptics";

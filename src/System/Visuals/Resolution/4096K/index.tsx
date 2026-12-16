import React from "react";
import { FourThousandNinetySixKDisplayOptics } from "./FourThousandNinetySixKDisplayOptics";

/**
 * 4096K Cosmic Matrix Visuals Module (Resolution-Sorted)
 */
export const FourThousandNinetySixKVisualSystem = {
  getFourThousandNinetySixKSuffix: () => "@1536x",
  isFourThousandNinetySixKEnabled: true,
  getOpticalTelemetry: (fovDeg?: number, refreshHz?: number) =>
    FourThousandNinetySixKDisplayOptics.getOpticalTelemetry(fovDeg, refreshHz),
  computeTilePartition: (maxHardwareTextureDim?: number) =>
    FourThousandNinetySixKDisplayOptics.computeTilePartition(maxHardwareTextureDim)
};

export const FourThousandNinetySixKContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="system-4096k-visuals">{children}</div>;
};

export * from "./FourThousandNinetySixKDisplayOptics";

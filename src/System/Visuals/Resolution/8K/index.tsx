import React from "react";
import { EightKDisplayOptics } from "./EightKDisplayOptics";

/**
 * 8K Ultra HD Visuals Module (Resolution-Sorted)
 */
export const EightKVisualSystem = {
  getEightKSuffix: () => "@4x",
  isEightKEnabled: true,
  getOpticalTelemetry: (fovDeg?: number, refreshHz?: number) =>
    EightKDisplayOptics.getOpticalTelemetry(fovDeg, refreshHz)
};

export const EightKContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="system-8k-visuals">{children}</div>;
};

export * from "./EightKDisplayOptics";

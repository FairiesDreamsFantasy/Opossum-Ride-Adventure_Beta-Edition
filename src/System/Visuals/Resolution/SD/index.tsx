import React from "react";
import { SDDisplayOptics } from "./SDDisplayOptics";

/**
 * SD Visuals Module (Resolution-Sorted)
 * Standard definition fallback for compatibility and legacy display emulation.
 */
export const SDVisualSystem = {
  getSDSuffix: () => "",
  isSDEnabled: true,
  getOpticalTelemetry: (fovDeg?: number, refreshHz?: number) =>
    SDDisplayOptics.getOpticalTelemetry(fovDeg, refreshHz)
};

export const SDContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="system-sd-visuals">{children}</div>;
};

export * from "./SDDisplayOptics";

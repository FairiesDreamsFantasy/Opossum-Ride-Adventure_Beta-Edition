import React from "react";
import { HDDisplayOptics } from "./HDDisplayOptics";

/**
 * HD Visuals Module (Resolution-Sorted)
 * High definition layout for standard modern screens.
 */
export const HDVisualSystem = {
  getHDSuffix: () => "@2x",
  isHDEnabled: true,
  getOpticalTelemetry: (fovDeg?: number, refreshHz?: number) =>
    HDDisplayOptics.getOpticalTelemetry(fovDeg, refreshHz)
};

export const HDContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="system-hd-visuals">{children}</div>;
};

export * from "./HDDisplayOptics";

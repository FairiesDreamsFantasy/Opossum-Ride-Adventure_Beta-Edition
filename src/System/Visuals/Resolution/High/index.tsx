/**
 * High Resolution Definition
 * Maximum fidelity for high-performance displays.
 */
import { ResolutionConfig } from "../index";

export const HighResolutionDefinition: ResolutionConfig = {
  width: 1920,
  height: 1080,
  pixelRatio: 2,
  antiAliasing: true
};

export * from "./HighSamplingKernel";

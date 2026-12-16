/**
 * Low Resolution Definition
 * Optimized for performance-constrained environments or retro aesthetic.
 */
import { ResolutionConfig } from "../index";

export const LowResolutionDefinition: ResolutionConfig = {
  width: 320,
  height: 240,
  pixelRatio: 1,
  antiAliasing: false
};

export * from "./LowSamplingKernel";

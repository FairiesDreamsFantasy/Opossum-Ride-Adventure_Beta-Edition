/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ParticleSystemManager, Particle } from "./ParticleAdvectionKernel";

export { ParticleSystemManager };
export type { Particle };

export const GeminiVFXRendererGeneral = {
  systemName: "Gemini VFX Renderer General Subsystem",
  status: "Active",
  particleLimits: 10000,
  hdrLighting: true,
  bloomIntensity: 0.5,
  particleManager: ParticleSystemManager
};

export default GeminiVFXRendererGeneral;

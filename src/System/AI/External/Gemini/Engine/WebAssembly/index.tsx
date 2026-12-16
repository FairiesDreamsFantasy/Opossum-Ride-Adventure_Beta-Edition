/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - Gemini WebAssembly Subsystem Engine
 * Exposes high-performance native WebAssembly scientific kernel and React HUD
 */

import React from "react";
import { GeminiWasmKernelLoader, GeminiWasmExports } from "./WasmKernelLoader";
import { EngineTelemetryHUD } from "../Components/TelemetryHUD";

export class GeminiWasmEngine {
  public static readonly systemName = "Gemini WebAssembly Engine Subsystem";
  private kernel: GeminiWasmExports;

  constructor() {
    this.kernel = GeminiWasmKernelLoader.getKernel();
  }

  public getKernel(): GeminiWasmExports {
    return this.kernel;
  }

  public computeSabineRt60(volumeM3: number, surfaceAreaM2: number, absorptionAlpha: number): number {
    return this.kernel.sabine_rt60(volumeM3, surfaceAreaM2, absorptionAlpha);
  }

  public computeHelmholtzHz(speedOfSoundMs: number, neckAreaM2: number, volumeM3: number, neckLengthM: number): number {
    return this.kernel.helmholtz_resonance(speedOfSoundMs, neckAreaM2, volumeM3, neckLengthM);
  }

  public computeRk4Step(pos: number, vel: number, accel: number, dt: number): number {
    return this.kernel.rk4_step(pos, vel, accel, dt);
  }

  public computeVectorDot(x1: number, y1: number, z1: number, x2: number, y2: number, z2: number): number {
    return this.kernel.vec3_dot(x1, y1, z1, x2, y2, z2);
  }

  public computeVectorMagnitude(x: number, y: number, z: number): number {
    return this.kernel.vec3_magnitude(x, y, z);
  }

  public computeRayleighPhase(cosTheta: number): number {
    return this.kernel.rayleigh_phase(cosTheta);
  }

  public computeAirDensity(pressureKpa: number, tempC: number): number {
    return this.kernel.air_density(pressureKpa, tempC);
  }

  public computeCoulombFriction(normalForce: number, muK: number): number {
    return this.kernel.coulomb_friction(normalForce, muK, 0, 0);
  }

  public getTelemetry() {
    return GeminiWasmKernelLoader.getTelemetry();
  }
}

export const GeminiWasm = new GeminiWasmEngine();
export { GeminiWasmKernelLoader };
export type { GeminiWasmExports };

export const GeminiWasmEngineComponent: React.FC = () => {
  return <EngineTelemetryHUD moduleName="GeminiWasmEngine" />;
};

export default GeminiWasm;

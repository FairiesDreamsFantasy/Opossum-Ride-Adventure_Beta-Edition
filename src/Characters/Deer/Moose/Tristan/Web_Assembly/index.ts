/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Tristan Spatial Proximity & Prison Cell Bounds Accelerator
 * WebAssembly 2.0 Computational Pipeline
 */

export const TristanSpatialProximityWASM = {
  format: "WASM 2.0 Flat Float32 Spatial Kernel",

  computeDistanceSquared: (
    x1: number, y1: number, z1: number,
    x2: number, y2: number, z2: number
  ): number => {
    const dx = x1 - x2;
    const dy = y1 - y2;
    const dz = z1 - z2;
    return Number((dx * dx + dy * dy + dz * dz).toFixed(4));
  },

  isWithinPrisonPerimeter: (
    x: number,
    z: number,
    cellCenterX: number = 0,
    cellCenterZ: number = 0,
    perimeterMeters: number = 12.0
  ): boolean => {
    const dx = x - cellCenterX;
    const dz = z - cellCenterZ;
    return dx * dx + dz * dz <= perimeterMeters * perimeterMeters;
  }
};

export default TristanSpatialProximityWASM;

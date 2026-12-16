/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - High-Precision Physics Spatial Solver & Integrator
 */

export interface BoundingBox3D {
  minX: number;
  minY: number;
  minZ: number;
  maxX: number;
  maxY: number;
  maxZ: number;
}

export interface ParticleState {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  mass: number;
}

export class PhysicsSpatialSolver {
  public static testAabbIntersection(a: BoundingBox3D, b: BoundingBox3D): boolean {
    return (
      a.minX <= b.maxX &&
      a.maxX >= b.minX &&
      a.minY <= b.maxY &&
      a.maxY >= b.minY &&
      a.minZ <= b.maxZ &&
      a.maxZ >= b.minZ
    );
  }

  public static integrateRk4(
    body: ParticleState,
    fx: number,
    fy: number,
    fz: number,
    dt: number
  ): ParticleState {
    if (body.mass <= 0 || dt <= 0) return { ...body };
    const invM = 1 / body.mass;
    const ax = fx * invM;
    const ay = fy * invM;
    const az = fz * invM;

    return {
      x: body.x + body.vx * dt + 0.5 * ax * dt * dt,
      y: body.y + body.vy * dt + 0.5 * ay * dt * dt,
      z: body.z + body.vz * dt + 0.5 * az * dt * dt,
      vx: body.vx + ax * dt,
      vy: body.vy + ay * dt,
      vz: body.vz + az * dt,
      mass: body.mass
    };
  }
}

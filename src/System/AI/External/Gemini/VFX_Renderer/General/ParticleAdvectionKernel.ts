/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - VFX Particle System & Reinhard Tone-Mapper
 */

export interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
}

export class ParticleSystemManager {
  public static advectParticles(
    particles: Particle[],
    wind: { x: number; y: number; z: number },
    dt: number
  ): Particle[] {
    if (dt <= 0) return particles;
    for (const p of particles) {
      if (p.life <= 0) continue;
      p.vx += (wind.x - p.vx) * 0.15 * dt;
      p.vy += (wind.y - p.vy) * 0.15 * dt;
      p.vz += (wind.z - p.vz) * 0.15 * dt;

      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      p.life = Math.max(0, p.life - dt);
    }
    return particles.filter(p => p.life > 0);
  }

  public static reinhardToneMap(r: number, g: number, b: number, exposure = 1.0): [number, number, number] {
    const er = r * exposure;
    const eg = g * exposure;
    const eb = b * exposure;

    return [
      Math.min(255, Math.round((er / (1 + er)) * 255)),
      Math.min(255, Math.round((eg / (1 + eg)) * 255)),
      Math.min(255, Math.round((eb / (1 + eb)) * 255))
    ];
  }
}

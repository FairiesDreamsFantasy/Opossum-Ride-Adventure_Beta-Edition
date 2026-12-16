/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C Engine Linear Memory & Vector Kinematics Interop
 */

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface KinematicsState {
  position: number;
  velocity: number;
  acceleration: number;
  massKg: number;
}

export class NativeCArenaAllocator {
  private buffer: ArrayBuffer;
  private u8: Uint8Array;
  private offset = 0;
  private capacity: number;

  constructor(capacityBytes: number = 65536) {
    this.capacity = capacityBytes;
    this.buffer = new ArrayBuffer(capacityBytes);
    this.u8 = new Uint8Array(this.buffer);
  }

  public alloc(bytes: number): number {
    const aligned = (bytes + 7) & ~7;
    if (this.offset + aligned > this.capacity) {
      throw new Error(`[Native C Arena] Out of Memory: requested ${bytes} bytes, capacity ${this.capacity}`);
    }
    const ptr = this.offset;
    this.offset += aligned;
    return ptr;
  }

  public reset(): void {
    this.offset = 0;
  }

  public getUsedBytes(): number {
    return this.offset;
  }

  public getCapacity(): number {
    return this.capacity;
  }
}

export class NativeCKinematics {
  public static addVec3(a: Vec3, b: Vec3): Vec3 {
    return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z };
  }

  public static scaleVec3(v: Vec3, s: number): Vec3 {
    return { x: v.x * s, y: v.y * s, z: v.z * s };
  }

  public static dotVec3(a: Vec3, b: Vec3): number {
    return a.x * b.x + a.y * b.y + a.z * b.z;
  }

  public static crossVec3(a: Vec3, b: Vec3): Vec3 {
    return {
      x: a.y * b.z - a.z * b.y,
      y: a.z * b.x - a.x * b.z,
      z: a.x * b.y - a.y * b.x
    };
  }

  public static integrateKinematics(
    state: KinematicsState,
    force: number,
    dragCoeff: number,
    deltaTime: number
  ): KinematicsState {
    if (state.massKg <= 0 || deltaTime <= 0) return { ...state };
    const dragForce = -dragCoeff * state.velocity * Math.abs(state.velocity);
    const netForce = force + dragForce;
    const accel = netForce / state.massKg;
    const nextVel = state.velocity + accel * deltaTime;
    const nextPos = state.position + nextVel * deltaTime;

    return {
      position: nextPos,
      velocity: nextVel,
      acceleration: accel,
      massKg: state.massKg
    };
  }
}

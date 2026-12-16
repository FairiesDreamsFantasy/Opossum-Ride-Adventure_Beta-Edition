/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface AtomicResolutionLockSnapshot {
  readonly width: number;
  readonly height: number;
  readonly revision: number;
  readonly checksumHex: string;
}

/**
 * Deterministic Atomic Resolution State Lock & FNV-1a Checksum Guard for Resolution/Rust.
 */
export class AtomicResolutionStateGuard {
  private static revisionCounter = 0;
  private static currentLock: AtomicResolutionLockSnapshot = Object.freeze({
    width: 1920,
    height: 1080,
    revision: 0,
    checksumHex: "00000000",
  });

  public static computeStateChecksum(width: number, height: number, revision: number): string {
    const payload = `${width}x${height}@${revision}`;
    let hash = 0x811c9dc5;
    for (let i = 0; i < payload.length; i++) {
      hash ^= payload.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    return (hash >>> 0).toString(16).padStart(8, "0");
  }

  /**
   * Validates finite positive bounds and atomically commits a frozen state snapshot.
   */
  public static lockAndValidateTransition(width: number, height: number): boolean {
    if (!Number.isFinite(width) || !Number.isFinite(height)) {
      return false;
    }
    const w = Math.trunc(width);
    const h = Math.trunc(height);
    if (w < 64 || h < 64 || w > 16777216 || h > 16777216) {
      return false;
    }

    const nextRev = this.revisionCounter + 1;
    this.revisionCounter = nextRev;
    this.currentLock = Object.freeze({
      width: w,
      height: h,
      revision: nextRev,
      checksumHex: this.computeStateChecksum(w, h, nextRev),
    });
    return true;
  }

  public static getLockedSnapshot(): AtomicResolutionLockSnapshot {
    return this.currentLock;
  }
}

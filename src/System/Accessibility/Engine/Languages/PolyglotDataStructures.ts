/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Deterministic fixed-capacity Float32 circular ring buffer for zero-GC accessibility telemetry.
 */
export class AccessibilityRingBufferF32 {
  private readonly buffer: Float32Array;
  private writeIndex = 0;
  private sampleCount = 0;

  constructor(capacity: number = 64) {
    const safeCapacity = Math.max(2, Math.min(65536, Math.floor(Number.isFinite(capacity) ? capacity : 64)));
    this.buffer = new Float32Array(safeCapacity);
  }

  public get capacity(): number {
    return this.buffer.length;
  }

  public get length(): number {
    return this.sampleCount;
  }

  public push(value: number): void {
    const sanitized = Number.isFinite(value) ? value : 0;
    this.buffer[this.writeIndex] = sanitized;
    this.writeIndex = (this.writeIndex + 1) % this.buffer.length;
    if (this.sampleCount < this.buffer.length) {
      this.sampleCount++;
    }
  }

  public clear(): void {
    this.buffer.fill(0);
    this.writeIndex = 0;
    this.sampleCount = 0;
  }

  public computeMean(): number {
    if (this.sampleCount === 0) return 0;
    let sum = 0;
    for (let i = 0; i < this.sampleCount; i++) {
      sum += this.buffer[i];
    }
    return sum / this.sampleCount;
  }

  public computeRms(): number {
    if (this.sampleCount === 0) return 0;
    let sumSq = 0;
    for (let i = 0; i < this.sampleCount; i++) {
      const v = this.buffer[i];
      sumSq += v * v;
    }
    return Math.sqrt(sumSq / this.sampleCount);
  }
}

export interface ImmutableAriaValidationSnapshot {
  readonly treeHashHex: string;
  readonly elementCount: number;
  readonly compliantCount: number;
  readonly complianceRate: number;
}

/**
 * Deterministic data structure helpers shared across the Languages bridge subsystem.
 */
export class PolyglotDataStructures {
  /**
   * Computes a deterministic 32-bit FNV-1a digest of an ARIA/XML payload for change detection.
   */
  public static computeFnv1aHash32(payload: string): string {
    let hash = 0x811c9dc5;
    for (let i = 0; i < payload.length; i++) {
      hash ^= payload.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    return (hash >>> 0).toString(16).padStart(8, "0");
  }

  /**
   * Produces a deeply frozen compliance snapshot compatible with Kotlin/C# immutable contracts.
   */
  public static createImmutableComplianceSnapshot(
    ariaPayload: string,
    elements: ReadonlyArray<{ id: string; ratio: number }>,
    minimumContrast: number = 4.5
  ): ImmutableAriaValidationSnapshot {
    const threshold = Number.isFinite(minimumContrast) && minimumContrast > 0 ? minimumContrast : 4.5;
    let compliantCount = 0;
    for (let i = 0; i < elements.length; i++) {
      const ratio = elements[i]?.ratio;
      if (Number.isFinite(ratio) && ratio >= threshold) {
        compliantCount++;
      }
    }
    const elementCount = elements.length;
    const complianceRate = elementCount > 0 ? compliantCount / elementCount : 1;

    return Object.freeze({
      treeHashHex: this.computeFnv1aHash32(ariaPayload || ""),
      elementCount,
      compliantCount,
      complianceRate,
    });
  }
}

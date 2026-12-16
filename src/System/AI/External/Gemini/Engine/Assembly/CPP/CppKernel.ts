/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C++ RAII Resource Scope & Safe Vector Interop
 */

export class SafeVector<T> {
  private data: T[] = [];

  constructor(initial?: T[]) {
    if (initial) {
      this.data = [...initial];
    }
  }

  public push(val: T): void {
    this.data.push(val);
  }

  public at(index: number): T {
    if (index < 0 || index >= this.data.length) {
      throw new Error(`[SafeVector OutOfBounds] index ${index} out of range [0, ${this.data.length})`);
    }
    return this.data[index];
  }

  public size(): number {
    return this.data.length;
  }

  public clear(): void {
    this.data = [];
  }

  public toArray(): T[] {
    return [...this.data];
  }
}

export class RaiiScope {
  private cleanupCallbacks: Array<() => void> = [];
  private isDisposed = false;

  public defer(cleanup: () => void): void {
    if (this.isDisposed) {
      cleanup();
      return;
    }
    this.cleanupCallbacks.push(cleanup);
  }

  public dispose(): void {
    if (this.isDisposed) return;
    this.isDisposed = true;
    while (this.cleanupCallbacks.length > 0) {
      const cb = this.cleanupCallbacks.pop();
      try {
        cb?.();
      } catch (err) {
        console.error("[RaiiScope Cleanup Error]", err);
      }
    }
  }
}

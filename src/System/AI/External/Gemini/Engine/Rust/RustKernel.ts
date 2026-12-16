/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - Rust Safe Reference Borrow Checker & Linear Buffer
 */

export interface BorrowRecord {
  borrowerId: string;
  isMutable: boolean;
  expiresTick: number;
}

export class SafeRustBorrowChecker<T> {
  private memory = new Map<number, { ptr: number; data: T; ownerId: string }>();
  private borrows = new Map<number, BorrowRecord[]>();
  private nextPtr = 0x1000;
  private currentTick = 0;

  public allocate(data: T, ownerId: string): number {
    const ptr = this.nextPtr;
    this.nextPtr += 0x10;
    this.memory.set(ptr, { ptr, data, ownerId });
    this.borrows.set(ptr, []);
    return ptr;
  }

  public borrowImmutable(ptr: number, borrowerId: string, duration = 1): T {
    const block = this.memory.get(ptr);
    if (!block) throw new Error(`[Rust Borrow] NullPointer: 0x${ptr.toString(16)}`);

    const list = this.borrows.get(ptr) || [];
    const active = list.filter(b => b.expiresTick > this.currentTick);
    if (active.some(b => b.isMutable)) {
      throw new Error(`[Rust Borrow Error] Cannot borrow 0x${ptr.toString(16)} immutably while mutable reference is held`);
    }
    active.push({ borrowerId, isMutable: false, expiresTick: this.currentTick + duration });
    this.borrows.set(ptr, active);
    return block.data;
  }

  public borrowMutable(ptr: number, borrowerId: string, duration = 1): { get: () => T; set: (v: T) => void } {
    const block = this.memory.get(ptr);
    if (!block) throw new Error(`[Rust Borrow] NullPointer: 0x${ptr.toString(16)}`);

    const list = this.borrows.get(ptr) || [];
    const active = list.filter(b => b.expiresTick > this.currentTick);
    if (active.length > 0) {
      throw new Error(`[Rust Borrow Error] Exclusive borrow violation on 0x${ptr.toString(16)}`);
    }
    active.push({ borrowerId, isMutable: true, expiresTick: this.currentTick + duration });
    this.borrows.set(ptr, active);

    return {
      get: () => block.data,
      set: (v: T) => {
        const currentList = (this.borrows.get(ptr) || []).filter(b => b.expiresTick > this.currentTick);
        const hasMut = currentList.find(b => b.borrowerId === borrowerId && b.isMutable);
        if (!hasMut) throw new Error(`[Rust Write Error] Mutable borrow expired on 0x${ptr.toString(16)}`);
        block.data = v;
      }
    };
  }

  public tick(): void {
    this.currentTick++;
  }

  public getStats() {
    return {
      activeBlocks: this.memory.size,
      currentTick: this.currentTick
    };
  }
}

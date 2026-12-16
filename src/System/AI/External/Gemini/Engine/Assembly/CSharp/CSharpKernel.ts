/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - C# CLR Managed Heap & Generational GC Simulator
 */

export interface ClrHeapStats {
  totalAllocations: number;
  liveObjects: number;
  collectionsRun: number;
  sweptObjects: number;
}

export class ClrManagedHeap {
  private objects: Map<string, { id: string; type: string; refs: string[]; gen: number; marked: boolean }> = new Map();
  private roots: Set<string> = new Set();
  private stats: ClrHeapStats = {
    totalAllocations: 0,
    liveObjects: 0,
    collectionsRun: 0,
    sweptObjects: 0
  };

  public allocate(id: string, type: string): void {
    this.objects.set(id, { id, type, refs: [], gen: 0, marked: false });
    this.stats.totalAllocations++;
    this.stats.liveObjects = this.objects.size;
  }

  public addRoot(id: string): void {
    this.roots.add(id);
  }

  public removeRoot(id: string): void {
    this.roots.delete(id);
  }

  public link(fromId: string, toId: string): void {
    const obj = this.objects.get(fromId);
    if (obj) {
      obj.refs.push(toId);
    }
  }

  public collect(): number {
    this.stats.collectionsRun++;
    for (const obj of this.objects.values()) {
      obj.marked = false;
    }

    const dfs = (id: string) => {
      const obj = this.objects.get(id);
      if (obj && !obj.marked) {
        obj.marked = true;
        for (const ref of obj.refs) {
          dfs(ref);
        }
      }
    };

    for (const root of this.roots) {
      dfs(root);
    }

    let swept = 0;
    for (const [id, obj] of Array.from(this.objects.entries())) {
      if (!obj.marked) {
        this.objects.delete(id);
        swept++;
      } else {
        obj.gen = Math.min(2, obj.gen + 1); // Promote to Gen 1 / Gen 2
      }
    }

    this.stats.sweptObjects += swept;
    this.stats.liveObjects = this.objects.size;
    return swept;
  }

  public getStats(): ClrHeapStats {
    return { ...this.stats };
  }
}

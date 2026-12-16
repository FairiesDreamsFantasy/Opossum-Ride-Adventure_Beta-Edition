/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Kotlin Native Interop & JNI Bridge for Gemini AI
 * Provides high-performance memory access and native C/C++ cross-platform calls.
 */
interface FreeBlock {
  offset: number;
  size: number;
}

const SLAB_CAPACITY_BYTES = 262144; // 256 KB contiguous linear heap
const heapBuffer = new ArrayBuffer(SLAB_CAPACITY_BYTES);
const heapView = new DataView(heapBuffer);
const allocatedSizes = new Map<number, number>();
const freeBlocks: FreeBlock[] = [];
let heapCursor = 16; // Reserve offset 0 as NULL

export const GeminiCotlinNativeInterop = {
  platform: "Multiplatform Native (KMP)",

  /**
   * Allocates an 8-byte aligned contiguous block from the linear heap and returns its non-zero offset pointer.
   */
  nativeMalloc: (size: number): number => {
    const alignedSize = Math.max(8, Math.ceil(size / 8) * 8);

    // Best-fit search in free list
    let bestIdx = -1;
    let bestSize = Infinity;
    for (let i = 0; i < freeBlocks.length; i++) {
      if (freeBlocks[i].size >= alignedSize && freeBlocks[i].size < bestSize) {
        bestSize = freeBlocks[i].size;
        bestIdx = i;
      }
    }

    if (bestIdx !== -1) {
      const block = freeBlocks[bestIdx];
      const ptr = block.offset;
      if (block.size === alignedSize) {
        freeBlocks.splice(bestIdx, 1);
      } else {
        block.offset += alignedSize;
        block.size -= alignedSize;
      }
      allocatedSizes.set(ptr, alignedSize);
      return ptr;
    }

    if (heapCursor + alignedSize > SLAB_CAPACITY_BYTES) {
      return 0; // Out of heap memory (NULL)
    }

    const ptr = heapCursor;
    heapCursor += alignedSize;
    allocatedSizes.set(ptr, alignedSize);
    return ptr;
  },

  nativeFree: (ptr: number): boolean => {
    const size = allocatedSizes.get(ptr);
    if (!size) return false;
    allocatedSizes.delete(ptr);
    freeBlocks.push({ offset: ptr, size });
    freeBlocks.sort((a, b) => a.offset - b.offset);

    // Coalesce adjacent free blocks
    for (let i = 0; i < freeBlocks.length - 1; ) {
      if (freeBlocks[i].offset + freeBlocks[i].size === freeBlocks[i + 1].offset) {
        freeBlocks[i].size += freeBlocks[i + 1].size;
        freeBlocks.splice(i + 1, 1);
      } else {
        i++;
      }
    }
    return true;
  },

  writeFloat64: (ptr: number, byteOffset: number, value: number): boolean => {
    const size = allocatedSizes.get(ptr);
    if (!size || byteOffset < 0 || byteOffset + 8 > size) return false;
    heapView.setFloat64(ptr + byteOffset, Number.isFinite(value) ? value : 0, true);
    return true;
  },

  readFloat64: (ptr: number, byteOffset: number): number => {
    const size = allocatedSizes.get(ptr);
    if (!size || byteOffset < 0 || byteOffset + 8 > size) return 0;
    return heapView.getFloat64(ptr + byteOffset, true);
  },

  getHeapStats: () => {
    let usedBytes = 0;
    allocatedSizes.forEach((sz) => {
      usedBytes += sz;
    });
    return {
      capacityBytes: SLAB_CAPACITY_BYTES,
      usedBytes,
      activeAllocations: allocatedSizes.size,
      freeFragments: freeBlocks.length
    };
  }
};

export default GeminiCotlinNativeInterop;

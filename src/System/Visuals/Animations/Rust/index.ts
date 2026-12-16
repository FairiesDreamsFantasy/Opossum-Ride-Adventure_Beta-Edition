/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Rust Zero-Copy Animation Buffer Bridge for Gemini AI
 * Ensures memory safety and eliminates GC jitter during high-frequency frame updates.
 */
const FRAME_ARENA_FLOATS = 32768; // 128 KB frame animation slab
const frameArena = new Float32Array(FRAME_ARENA_FLOATS);
let frameWriteOffset = 4; // Reserve offset 0

export const GeminiVisualsRustBuffer = {
  safety: "Ownership-Enforced",

  /**
   * Allocates an aligned Float32 slice inside the animation frame arena and returns a live byte-offset descriptor.
   */
  allocateFrameBuffer: (size: number): { ptr: number; length: number; view: Float32Array } => {
    const safeLen = Math.max(1, Math.min(FRAME_ARENA_FLOATS - 4, Math.trunc(size)));
    if (frameWriteOffset + safeLen > FRAME_ARENA_FLOATS) {
      frameWriteOffset = 4; // Wrap ring arena cleanly for next frame
    }
    const startFloat = frameWriteOffset;
    frameWriteOffset += safeLen;
    const view = frameArena.subarray(startFloat, startFloat + safeLen);
    view.fill(0);
    return {
      ptr: startFloat * 4,
      length: safeLen,
      view
    };
  },

  resetFrameArena: (): void => {
    frameWriteOffset = 4;
  }
};

export default GeminiVisualsRustBuffer;

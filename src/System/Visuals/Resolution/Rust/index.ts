/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AtomicResolutionStateGuard } from "./AtomicResolutionStateGuard";

/**
 * Rust Resolution State Lock Bridge for Gemini AI
 * Prevents memory corruption and fragmentation during dynamic resolution scaling.
 */
export const GeminiVisualsRustResLock = {
  mechanic: "Arc<Mutex<ResolutionState>>",
  
  /**
   * Safely updates resolution state with atomic enforcement.
   */
  lockAndSetResolution: (width: number, height: number): boolean => {
    return AtomicResolutionStateGuard.lockAndValidateTransition(width, height);
  }
};

export * from "./AtomicResolutionStateGuard";
export default GeminiVisualsRustResLock;

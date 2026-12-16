/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - TTS WebAssembly Buffer Router
 * WebAssembly 2.0 Speech Processing Bridge
 */

import { TTS_WASM_RUNTIME, allocateVoiceBuffer } from "./BufferAllocator";
import { convolveImpulseWASM } from "./ImpulseConvolver";

export { TTS_WASM_RUNTIME, allocateVoiceBuffer } from "./BufferAllocator";
export { convolveImpulseWASM } from "./ImpulseConvolver";

export const TTSWasmBufferRouter = {
  runtime: TTS_WASM_RUNTIME,
  allocateVoiceBuffer,
  convolveImpulseWASM
};

export default TTSWasmBufferRouter;

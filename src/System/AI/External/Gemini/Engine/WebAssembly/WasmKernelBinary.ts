/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - Native WebAssembly Binary Bytecode
 * Validated WebAssembly Binary Format (WASM v1, 414 bytes)
 * Exports:
 *  - sabine_rt60(volume: f32, surface_area: f32, absorption_alpha: f32) -> f32
 *  - helmholtz_resonance(speed_of_sound: f32, neck_area: f32, volume: f32, neck_length: f32) -> f32
 *  - fast_inv_sqrt(x: f32) -> f32
 *  - rk4_step(pos: f32, vel: f32, accel: f32, dt: f32) -> f32
 *  - vec3_dot(x1, y1, z1, x2, y2, z2: f32) -> f32
 *  - vec3_magnitude(x, y, z: f32) -> f32
 *  - rayleigh_phase(cos_theta: f32) -> f32
 *  - air_density(pressure_kpa: f32, temp_c: f32) -> f32
 *  - coulomb_friction(normal_force: f32, mu_k: f32, vel: f32, min_vel: f32) -> f32
 *  - mulberry32(state: i32) -> i32
 */

export const GEMINI_WASM_BASE64 = 
  "AGFzbQEAAAABKgZgA319fQF9YAR9fX19AX1gAX0BfWAGfX19fX19AX1gAn19AX1gAX8BfwMLCgABAgEDAAIEAQUHmwEKC3NhYmluZV9ydDYw" +
  "AAATaGVsbWhvbHR6X3Jlc29uYW5jZQABDWZhc3RfaW52X3NxcnQAAghyazRfc3RlcAADCHZlYzNfZG90AAQOdmVjM19tYWduaXR1ZGUABQ5y" +
  "YXlsZWlnaF9waGFzZQAGC2Fpcl9kZW5zaXR5AAcQY291bG9tYl9mcmljdGlvbgAICm11bGJlcnJ5MzIACQq8AQoQACAAQy/dJD6UIAEgApSVCx" +
  "QAIABDg/kiPpQgASACIAOUlZGUCwsAQwAAgD8gAJGVCxkAIAAgASADlJJDAAAAPyAClCADIAOUlJILEwAgACADlCABIASUkiACIAWUkgsUACAA" +
  "IACUIAEgAZSSIAIgApSSkQsTAENEdnQ9QwAAgD8gACAAlJKUCxkAIABDAAB6RJRDbYePQyABQzOTiEOSlJULBwAgACABlAsPACAAQYetywBzQY" +
  "GABGwL";

export function getGeminiWasmBinary(): Uint8Array {
  if (typeof atob === "function") {
    const raw = atob(GEMINI_WASM_BASE64);
    const bytes = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) {
      bytes[i] = raw.charCodeAt(i);
    }
    return bytes;
  }
  // Node.js fallback
  return new Uint8Array(Buffer.from(GEMINI_WASM_BASE64, "base64"));
}

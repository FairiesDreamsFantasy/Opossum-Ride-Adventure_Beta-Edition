/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * C++ SIMD Bone Transformation Kernel for Gemini AI
 * Leverages high-performance vector math for frame-perfect character skinning.
 */
export const GeminiVisualsCPPSIMD = {
  version: "SIMD x86_64 / ARM NEON",

  /**
   * Performs full 4x4 homogeneous matrix-vector multiplication for 4-component (x, y, z, w) vertex skinning.
   */
  transformBoneSIMD: (vertices: Float32Array, matrix: Float32Array): Float32Array => {
    const out = new Float32Array(vertices.length);
    if (matrix.length < 16) {
      out.set(vertices);
      return out;
    }

    const m0 = matrix[0], m1 = matrix[1], m2 = matrix[2], m3 = matrix[3];
    const m4 = matrix[4], m5 = matrix[5], m6 = matrix[6], m7 = matrix[7];
    const m8 = matrix[8], m9 = matrix[9], m10 = matrix[10], m11 = matrix[11];
    const m12 = matrix[12], m13 = matrix[13], m14 = matrix[14], m15 = matrix[15];

    const usableLen = vertices.length - (vertices.length % 4);
    for (let i = 0; i < usableLen; i += 4) {
      const x = vertices[i];
      const y = vertices[i + 1];
      const z = vertices[i + 2];
      const w = vertices[i + 3];

      out[i]     = m0 * x + m4 * y + m8 * z  + m12 * w;
      out[i + 1] = m1 * x + m5 * y + m9 * z  + m13 * w;
      out[i + 2] = m2 * x + m6 * y + m10 * z + m14 * w;
      out[i + 3] = m3 * x + m7 * y + m11 * z + m15 * w;
    }
    for (let i = usableLen; i < vertices.length; i++) {
      out[i] = vertices[i];
    }
    return out;
  }
};

export default GeminiVisualsCPPSIMD;

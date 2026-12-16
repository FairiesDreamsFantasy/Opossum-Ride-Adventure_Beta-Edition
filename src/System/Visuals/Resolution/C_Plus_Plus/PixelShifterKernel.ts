/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * High-Precision RGBA Resampling & Edge Gradient Kernel for Resolution/C_Plus_Plus.
 * Replaces no-op comments with deterministic bilinear spatial shifting and luma energy measurement.
 */
export class PixelShifterKernel {
  /**
   * Applies sub-pixel spatial shifting across a packed RGBA buffer using bilinear interpolation
   * over fractional shift factor dx = clamp(factor - Math.floor(factor), 0, 1).
   */
  public static shiftBufferBilinear(buffer: Uint8ClampedArray, factor: number, widthHint?: number): number {
    if (!buffer || buffer.length < 4 || !Number.isFinite(factor)) {
      return 0;
    }

    const totalPixels = Math.floor(buffer.length / 4);
    const width = widthHint && widthHint > 0 ? Math.min(totalPixels, Math.floor(widthHint)) : totalPixels;
    const alpha = Math.max(0, Math.min(1, factor - Math.floor(factor)));
    const invAlpha = 1 - alpha;
    const strideShift = Math.max(0, Math.min(width - 1, Math.floor(Math.abs(factor))));

    let modifiedChannels = 0;
    if (alpha === 0 && strideShift === 0) {
      return 0;
    }

    const copy = new Uint8ClampedArray(buffer);
    for (let px = 0; px < totalPixels; px++) {
      const col = px % width;
      const rowBase = px - col;
      const srcCol0 = Math.min(width - 1, col + strideShift);
      const srcCol1 = Math.min(width - 1, srcCol0 + 1);
      const idxDst = px * 4;
      const idx0 = (rowBase + srcCol0) * 4;
      const idx1 = (rowBase + srcCol1) * 4;

      if (idx1 + 3 >= copy.length) continue;

      buffer[idxDst] = Math.round(copy[idx0] * invAlpha + copy[idx1] * alpha);
      buffer[idxDst + 1] = Math.round(copy[idx0 + 1] * invAlpha + copy[idx1 + 1] * alpha);
      buffer[idxDst + 2] = Math.round(copy[idx0 + 2] * invAlpha + copy[idx1 + 2] * alpha);
      buffer[idxDst + 3] = copy[idx0 + 3];
      modifiedChannels += 3;
    }

    return modifiedChannels;
  }

  /**
   * Computes mean horizontal Rec.709 luminance gradient energy across an RGBA buffer.
   */
  public static computeMeanLumaGradient(buffer: Uint8ClampedArray): number {
    if (!buffer || buffer.length < 8) return 0;
    const pixelCount = Math.floor(buffer.length / 4);
    let prevLuma = 0.2126 * buffer[0] + 0.7152 * buffer[1] + 0.0722 * buffer[2];
    let sumDiff = 0;

    for (let i = 1; i < pixelCount; i++) {
      const offset = i * 4;
      const luma = 0.2126 * buffer[offset] + 0.7152 * buffer[offset + 1] + 0.0722 * buffer[offset + 2];
      sumDiff += Math.abs(luma - prevLuma);
      prevLuma = luma;
    }

    return sumDiff / Math.max(1, pixelCount - 1);
  }
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface AspectRatioResult {
  readonly width: number;
  readonly height: number;
  readonly ratio: number;
  readonly simplifiedX: number;
  readonly simplifiedY: number;
}

export interface DisplayOpticsMetrics {
  readonly widthPx: number;
  readonly heightPx: number;
  readonly totalPixels: number;
  readonly megapixels: number;
  readonly diagonalPixels: number;
  readonly nyquistCyclesPerDegree: number;
  readonly arcminutesPerPixel: number;
  readonly exceedsHumanFovealAcuity: boolean;
  readonly rgba8BandwidthGbps60Hz: number;
}

/**
 * Core Mathematical & Display Optics Kernels for System/Visuals/Resolution.
 * Grounded in Shannon-Nyquist spatial sampling, Euclidean GCD aspect reduction,
 * Mitchell-Netravali (B=1/3, C=1/3) & Lanczos-2 resampling kernels, and IEEE 754 stability.
 */
export class ResolutionOpticsMath {
  public static sanitizeFinite(value: number, fallback: number = 0): number {
    return Number.isFinite(value) ? value : fallback;
  }

  public static clampDimension(value: number, min: number = 1, max: number = 16777216): number {
    if (!Number.isFinite(value)) return min;
    return Math.max(min, Math.min(max, Math.round(value)));
  }

  /**
   * Euclidean GCD for exact rational aspect ratio reduction (e.g., 1920x1080 -> 16:9).
   */
  public static gcd(a: number, b: number): number {
    let x = Math.abs(Math.trunc(this.sanitizeFinite(a, 1)));
    let y = Math.abs(Math.trunc(this.sanitizeFinite(b, 1)));
    while (y !== 0) {
      const t = y;
      y = x % y;
      x = t;
    }
    return x === 0 ? 1 : x;
  }

  public static computeExactAspectRatio(width: number, height: number): AspectRatioResult {
    const safeW = this.clampDimension(width, 1);
    const safeH = this.clampDimension(height, 1);
    const divisor = this.gcd(safeW, safeH);
    return {
      width: safeW,
      height: safeH,
      ratio: safeW / safeH,
      simplifiedX: safeW / divisor,
      simplifiedY: safeH / divisor,
    };
  }

  /**
   * Snaps a sub-pixel coordinate to an exact device pixel boundary for crisp line rendering.
   */
  public static snapSubpixelBoundary(coord: number, devicePixelRatio: number = 1): number {
    const safeCoord = this.sanitizeFinite(coord, 0);
    const safeDpr = Number.isFinite(devicePixelRatio) && devicePixelRatio > 0 ? devicePixelRatio : 1;
    return Math.round(safeCoord * safeDpr) / safeDpr;
  }

  /**
   * Computes Shannon-Nyquist spatial frequency (cycles per degree) across horizontal FOV
   * and compares against the 60 CPD (0.5 arcmin/px) human foveal acuity benchmark (20/20 vision ~ 30 CPD).
   */
  public static computeDisplayOpticsMetrics(
    widthPx: number,
    heightPx: number,
    horizontalFovDeg: number = 70,
    refreshHz: number = 60
  ): DisplayOpticsMetrics {
    const w = this.clampDimension(widthPx, 1);
    const h = this.clampDimension(heightPx, 1);
    const fov = Number.isFinite(horizontalFovDeg) ? Math.max(10, Math.min(170, horizontalFovDeg)) : 70;
    const hz = Number.isFinite(refreshHz) ? Math.max(1, Math.min(1000, refreshHz)) : 60;

    const totalPixels = w * h;
    const megapixels = totalPixels / 1_000_000;
    const diagonalPixels = Math.hypot(w, h);
    const pixelsPerDegree = w / fov;
    const nyquistCyclesPerDegree = pixelsPerDegree * 0.5;
    const arcminutesPerPixel = 60 / Math.max(1e-6, pixelsPerDegree);

    // Uncompressed 32-bpp RGBA8 raw bandwidth in Gbps (bits/sec / 1e9)
    const rgba8BandwidthGbps60Hz = (totalPixels * 32 * hz) / 1e9;

    return {
      widthPx: w,
      heightPx: h,
      totalPixels,
      megapixels,
      diagonalPixels,
      nyquistCyclesPerDegree,
      arcminutesPerPixel,
      exceedsHumanFovealAcuity: nyquistCyclesPerDegree >= 60,
      rgba8BandwidthGbps60Hz,
    };
  }

  /**
   * Mitchell-Netravali bicubic filter kernel (standard sharp/ringing-free B=1/3, C=1/3).
   */
  public static evaluateMitchellNetravaliWeight(
    distance: number,
    b: number = 1 / 3,
    c: number = 1 / 3
  ): number {
    if (!Number.isFinite(distance)) return 0;
    const x = Math.abs(distance);
    if (x >= 2) return 0;
    const x2 = x * x;
    const x3 = x2 * x;
    if (x < 1) {
      return (
        ((12 - 9 * b - 6 * c) * x3 +
          (-18 + 12 * b + 6 * c) * x2 +
          (6 - 2 * b)) /
        6
      );
    }
    return (
      ((-b - 6 * c) * x3 +
        (6 * b + 30 * c) * x2 +
        (-12 * b - 48 * c) * x +
        (8 * b + 24 * c)) /
      6
    );
  }

  /**
   * Windowed 2-lobe Lanczos sinc resampling weight for high-frequency spatial scaling.
   */
  public static evaluateLanczos2Weight(distance: number): number {
    if (!Number.isFinite(distance)) return 0;
    const x = Math.abs(distance);
    if (x === 0) return 1;
    if (x >= 2) return 0;
    const piX = Math.PI * x;
    const piXHalf = piX * 0.5;
    return (Math.sin(piX) / piX) * (Math.sin(piXHalf) / piXHalf);
  }
}

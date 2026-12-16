/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { APCA_THRESHOLD_CONSTANTS, SRGB_CONSTANTS } from "./General/SensoryThresholds";
import { NumericalStabilityGuard } from "./NumericalStabilityGuard";

export type RgbTriple = readonly [number, number, number];
export type ColorVisionDeficiencyType = "protanopia" | "deuteranopia" | "tritanopia";

export interface CieLabColor {
  readonly L: number;
  readonly a: number;
  readonly b: number;
}

export interface ContrastAuditReport {
  readonly wcagRatio: number;
  readonly apcaLc: number;
  readonly passesWcagAA: boolean;
  readonly passesWcagAAA: boolean;
  readonly passesCvdContrastSafe: boolean;
}

/**
 * Perceptual Color Optics Engine implementing WCAG 2.1, APCA Lc polarity-aware contrast,
 * CIE XYZ (D65) / CIE L*a*b* transformations, ΔE76 / ΔE94 perceptual distance,
 * and Machado-Oliveira-Fernandes / Viénot physiological CVD matrix simulation.
 */
export class PerceptualColorOptics {
  /**
   * Linearizes an 8-bit sRGB channel [0, 255] to linear light [0, 1] per IEC 61966-2-1.
   */
  public static srgbChannelToLinear(channel255: number): number {
    const norm = NumericalStabilityGuard.clampRgbChannel(channel255) / 255;
    if (norm <= SRGB_CONSTANTS.TRANSFER_THRESHOLD_IEC) {
      return norm / SRGB_CONSTANTS.LINEAR_DIVISOR;
    }
    return Math.pow(
      (norm + SRGB_CONSTANTS.GAMMA_OFFSET) / SRGB_CONSTANTS.GAMMA_SCALE,
      SRGB_CONSTANTS.GAMMA_EXPONENT
    );
  }

  /**
   * Encodes linear RGB [0, 1] back into 8-bit sRGB [0, 255].
   */
  public static linearToSrgbChannel(linear: number): number {
    const c = NumericalStabilityGuard.clampUnit(linear, 0);
    const encoded =
      c <= 0.0031308
        ? c * SRGB_CONSTANTS.LINEAR_DIVISOR
        : SRGB_CONSTANTS.GAMMA_SCALE * Math.pow(c, 1 / SRGB_CONSTANTS.GAMMA_EXPONENT) -
          SRGB_CONSTANTS.GAMMA_OFFSET;
    return Math.round(NumericalStabilityGuard.clampUnit(encoded, 0) * 255);
  }

  /**
   * Computes signed APCA (SAPC/W3) perceptual lightness contrast Lc ∈ [-108, +106].
   * Positive Lc denotes dark text on light background; negative denotes light text on dark background.
   */
  public static computeApcaContrastLc(textRgb: RgbTriple, backgroundRgb: RgbTriple): number {
    const apcaY = (rgb: RgbTriple): number => {
      const r = Math.pow(NumericalStabilityGuard.clampRgbChannel(rgb[0]) / 255, SRGB_CONSTANTS.GAMMA_EXPONENT);
      const g = Math.pow(NumericalStabilityGuard.clampRgbChannel(rgb[1]) / 255, SRGB_CONSTANTS.GAMMA_EXPONENT);
      const b = Math.pow(NumericalStabilityGuard.clampRgbChannel(rgb[2]) / 255, SRGB_CONSTANTS.GAMMA_EXPONENT);
      const y =
        r * SRGB_CONSTANTS.APCA_S_R +
        g * SRGB_CONSTANTS.APCA_S_G +
        b * SRGB_CONSTANTS.APCA_S_B;
      if (y < APCA_THRESHOLD_CONSTANTS.BLACK_CLAMP_THRESHOLD) {
        return (
          y +
          Math.pow(
            APCA_THRESHOLD_CONSTANTS.BLACK_CLAMP_THRESHOLD - y,
            APCA_THRESHOLD_CONSTANTS.BLACK_CLAMP_EXPONENT
          )
        );
      }
      return y;
    };

    const yTxt = apcaY(textRgb);
    const yBg = apcaY(backgroundRgb);

    if (Math.abs(yBg - yTxt) < APCA_THRESHOLD_CONSTANTS.DELTA_Y_MIN) {
      return 0;
    }

    let rawContrast: number;
    if (yBg > yTxt) {
      rawContrast =
        (Math.pow(yBg, APCA_THRESHOLD_CONSTANTS.NORM_BG_EXPONENT) -
          Math.pow(yTxt, APCA_THRESHOLD_CONSTANTS.NORM_TXT_EXPONENT)) *
        APCA_THRESHOLD_CONSTANTS.SCALE_BOW;
      if (rawContrast < APCA_THRESHOLD_CONSTANTS.LO_CLIP) return 0;
      return (rawContrast - APCA_THRESHOLD_CONSTANTS.LOW_CONTRAST_OFFSET) * 100;
    }

    rawContrast =
      (Math.pow(yBg, APCA_THRESHOLD_CONSTANTS.REV_BG_EXPONENT) -
        Math.pow(yTxt, APCA_THRESHOLD_CONSTANTS.REV_TXT_EXPONENT)) *
      APCA_THRESHOLD_CONSTANTS.SCALE_WOB;
    if (rawContrast > -APCA_THRESHOLD_CONSTANTS.LO_CLIP) return 0;
    return (rawContrast + APCA_THRESHOLD_CONSTANTS.LOW_CONTRAST_OFFSET) * 100;
  }

  /**
   * Converts sRGB [0..255] to CIE L*a*b* under D65 standard illuminant.
   */
  public static rgbToCieLab(rgb: RgbTriple): CieLabColor {
    const r = this.srgbChannelToLinear(rgb[0]);
    const g = this.srgbChannelToLinear(rgb[1]);
    const b = this.srgbChannelToLinear(rgb[2]);

    // sRGB -> CIE XYZ (D65 reference white Xn=0.95047, Yn=1.00000, Zn=1.08883)
    const x = (0.4124564 * r + 0.3575761 * g + 0.1804375 * b) / 0.95047;
    const y = (0.2126729 * r + 0.7151522 * g + 0.0721750 * b) / 1.0;
    const z = (0.0193339 * r + 0.1191920 * g + 0.9503041 * b) / 1.08883;

    const f = (t: number): number => (t > 216 / 24389 ? Math.cbrt(t) : (841 / 108) * t + 4 / 29);

    const fx = f(x);
    const fy = f(y);
    const fz = f(z);

    return {
      L: 116 * fy - 16,
      a: 500 * (fx - fy),
      b: 200 * (fy - fz),
    };
  }

  /**
   * Computes CIE76 Euclidean perceptual color difference ΔE*ab.
   */
  public static computeDeltaE76(rgb1: RgbTriple, rgb2: RgbTriple): number {
    const lab1 = this.rgbToCieLab(rgb1);
    const lab2 = this.rgbToCieLab(rgb2);
    return Math.hypot(lab1.L - lab2.L, lab1.a - lab2.a, lab1.b - lab2.b);
  }

  /**
   * Computes CIE94 perceptual color difference (graphic-arts weights kL=1, K1=0.045, K2=0.015).
   */
  public static computeDeltaE94(rgb1: RgbTriple, rgb2: RgbTriple): number {
    const lab1 = this.rgbToCieLab(rgb1);
    const lab2 = this.rgbToCieLab(rgb2);

    const dL = lab1.L - lab2.L;
    const c1 = Math.hypot(lab1.a, lab1.b);
    const c2 = Math.hypot(lab2.a, lab2.b);
    const dC = c1 - c2;

    const da = lab1.a - lab2.a;
    const db = lab1.b - lab2.b;
    const dHSq = Math.max(0, da * da + db * db - dC * dC);
    const dH = Math.sqrt(dHSq);

    const sL = 1;
    const sC = 1 + 0.045 * c1;
    const sH = 1 + 0.015 * c1;

    return Math.hypot(dL / sL, dC / sC, dH / sH);
  }

  /**
   * Simulates Protanopia, Deuteranopia, or Tritanopia in linear sRGB light space
   * using Viénot-Brettel-Mollon linear dichromatic projection matrices.
   */
  public static simulateColorVisionDeficiency(
    rgb: RgbTriple,
    type: ColorVisionDeficiencyType
  ): [number, number, number] {
    const r = this.srgbChannelToLinear(rgb[0]);
    const g = this.srgbChannelToLinear(rgb[1]);
    const b = this.srgbChannelToLinear(rgb[2]);

    let sr: number;
    let sg: number;
    let sb: number;

    if (type === "protanopia") {
      sr = 0.152286 * r + 1.052583 * g - 0.204868 * b;
      sg = 0.114503 * r + 0.786281 * g + 0.099216 * b;
      sb = -0.003882 * r - 0.048116 * g + 1.051998 * b;
    } else if (type === "deuteranopia") {
      sr = 0.367322 * r + 0.860646 * g - 0.227968 * b;
      sg = 0.280085 * r + 0.672501 * g + 0.047413 * b;
      sb = -0.011820 * r + 0.042940 * g + 0.968881 * b;
    } else {
      sr = 1.255528 * r - 0.076749 * g - 0.178779 * b;
      sg = -0.078411 * r + 0.930809 * g + 0.147602 * b;
      sb = 0.004733 * r + 0.691367 * g + 0.303900 * b;
    }

    return [
      this.linearToSrgbChannel(sr),
      this.linearToSrgbChannel(sg),
      this.linearToSrgbChannel(sb),
    ];
  }

  /**
   * Audits a foreground/background pair across WCAG 2.1, APCA Lc, and all three dichromatic CVD modes.
   */
  public static auditPairAcrossOptics(
    fg: RgbTriple,
    bg: RgbTriple,
    minWcagRatio: number = 4.5
  ): ContrastAuditReport {
    const wcagRatioOf = (c1: RgbTriple, c2: RgbTriple): number => {
      const lum = (c: RgbTriple): number =>
        SRGB_CONSTANTS.BT709_R * this.srgbChannelToLinear(c[0]) +
        SRGB_CONSTANTS.BT709_G * this.srgbChannelToLinear(c[1]) +
        SRGB_CONSTANTS.BT709_B * this.srgbChannelToLinear(c[2]);
      const l1 = lum(c1);
      const l2 = lum(c2);
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    };

    const wcagRatio = wcagRatioOf(fg, bg);
    const apcaLc = this.computeApcaContrastLc(fg, bg);

    const cvdModes: readonly ColorVisionDeficiencyType[] = ["protanopia", "deuteranopia", "tritanopia"];
    const passesCvdContrastSafe = cvdModes.every((mode) => {
      const simFg = this.simulateColorVisionDeficiency(fg, mode);
      const simBg = this.simulateColorVisionDeficiency(bg, mode);
      return wcagRatioOf(simFg, simBg) >= minWcagRatio;
    });

    return {
      wcagRatio,
      apcaLc,
      passesWcagAA: wcagRatio >= minWcagRatio,
      passesWcagAAA: wcagRatio >= 7.0,
      passesCvdContrastSafe,
    };
  }
}

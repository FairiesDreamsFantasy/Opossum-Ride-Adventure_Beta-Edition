/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Physical, Psychophysical, and Colorimetric Constants for the System Accessibility Engine.
 * Strictly grounded in ITU-R BT.709 / IEC 61966-2-1 (sRGB), APCA (SAPC/W3),
 * Weber-Fechner / Stevens Psychophysical Laws, and Woodworth-Schlosser Binaural Acoustics.
 */

export const SRGB_CONSTANTS = Object.freeze({
  /** IEC 61966-2-1 / WCAG 2.1 linear segment cutoff (exact specification: 0.04045; legacy 0.03928 supported via both constants). */
  TRANSFER_THRESHOLD_IEC: 0.04045,
  TRANSFER_THRESHOLD_WCAG20: 0.03928,
  LINEAR_DIVISOR: 12.92,
  GAMMA_OFFSET: 0.055,
  GAMMA_SCALE: 1.055,
  GAMMA_EXPONENT: 2.4,
  /** ITU-R BT.709 photopic luminance coefficients (sum = 1.0). */
  BT709_R: 0.2126,
  BT709_G: 0.7152,
  BT709_B: 0.0722,
  /** CIE XYZ D65 white point luminance coefficients (sum ≈ 1.0000001). */
  APCA_S_R: 0.2126729,
  APCA_S_G: 0.7151522,
  APCA_S_B: 0.0721750,
} as const);

export const APCA_THRESHOLD_CONSTANTS = Object.freeze({
  BLACK_CLAMP_THRESHOLD: 0.022,
  BLACK_CLAMP_EXPONENT: 1.414,
  DELTA_Y_MIN: 0.0005,
  NORM_BG_EXPONENT: 0.56,
  NORM_TXT_EXPONENT: 0.57,
  REV_BG_EXPONENT: 0.65,
  REV_TXT_EXPONENT: 0.62,
  SCALE_BOW: 1.14,
  SCALE_WOB: 1.14,
  LO_CLIP: 0.1,
  LOW_CONTRAST_OFFSET: 0.027,
} as const);

export const PSYCHOPHYSICS_CONSTANTS = Object.freeze({
  /** Weber fractions k = ΔI / I across human sensory modalities. */
  WEBER_FRACTION_BRIGHTNESS: 0.079,
  WEBER_FRACTION_LOUDNESS: 0.048,
  WEBER_FRACTION_VIBROTACTILE: 0.046,
  /** Stevens' Power Law exponents ψ(I) = k * (I - I_0)^a. */
  STEVENS_EXP_BRIGHTNESS_POINT: 0.5,
  STEVENS_EXP_BRIGHTNESS_EXTENDED: 0.33,
  STEVENS_EXP_LOUDNESS_BINAURAL: 0.67,
  STEVENS_EXP_LOUDNESS_MONAURAL: 0.54,
  STEVENS_EXP_VIBRATION_250HZ: 0.6,
  STEVENS_EXP_VIBRATION_60HZ: 0.95,
  /** Standard ISO auditory reference pressure (20 µPa) and threshold luminance (cd/m²). */
  AUDIO_REF_PRESSURE_PA: 20e-6,
  SCOTOPIC_THRESHOLD_CD_M2: 1e-6,
} as const);

export const BINAURAL_ACOUSTIC_CONSTANTS = Object.freeze({
  /** Effective spherical human head radius in meters (Woodworth-Schlosser model). */
  SPHERICAL_HEAD_RADIUS_M: 0.0875,
  /** Speed of sound in dry air at 20 °C (m/s). */
  SPEED_OF_SOUND_20C_MPS: 343.2,
  /** Reference distance for near-field clamping (meters). */
  REFERENCE_DISTANCE_M: 1.0,
  /** Minimum audible gain floor to preserve spatial presence. */
  MIN_SPATIAL_GAIN: 0.05,
  /** Maximum human audible frequency ceiling for assistive cue synthesis (Hz). */
  MAX_NYQUIST_SAFE_AUDIO_HZ: 20000,
} as const);

export const SPEECH_QUEUE_CONSTANTS = Object.freeze({
  MIN_WPM: 120,
  DEFAULT_WPM: 180,
  MAX_WPM: 450,
  AVERAGE_CHARS_PER_WORD: 5.0,
  /** Strict utilization ceiling ρ < 1.0 for M/M/1 and M/D/1 queuing stability. */
  MAX_SAFE_UTILIZATION_RHO: 0.92,
} as const);

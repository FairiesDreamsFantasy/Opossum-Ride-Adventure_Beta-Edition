/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BINAURAL_ACOUSTIC_CONSTANTS, PSYCHOPHYSICS_CONSTANTS } from "./General/SensoryThresholds";
import { NumericalStabilityGuard } from "./NumericalStabilityGuard";

export interface SpatialVector3 {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

export interface BinauralCueVector {
  readonly distance: number;
  readonly azimuthRad: number;
  readonly panStereo: number;
  readonly leftGain: number;
  readonly rightGain: number;
  readonly itdSeconds: number;
  readonly distanceAttenuation: number;
  readonly perceivedLoudnessSones: number;
}

/**
 * Spatial Acoustic Psychoacoustics Solver for Accessibility Audio Cues.
 * Combines Woodworth-Schlosser spherical-head ITD, constant-power stereo panning,
 * safe inverse-square attenuation, and Stevens' Power Law perceived loudness scaling.
 */
export class SpatialAcousticPsychoacoustics {
  /**
   * Woodworth-Schlosser spherical-head Interaural Time Difference (seconds):
   * ITD = (a / c) * (θ + sin(θ)), for θ ∈ [-π/2, +π/2].
   */
  public static computeWoodworthITD(
    azimuthRad: number,
    headRadiusMeters: number = BINAURAL_ACOUSTIC_CONSTANTS.SPHERICAL_HEAD_RADIUS_M,
    speedOfSoundMps: number = BINAURAL_ACOUSTIC_CONSTANTS.SPEED_OF_SOUND_20C_MPS
  ): number {
    const safeAzimuth = NumericalStabilityGuard.clampFinite(
      azimuthRad,
      -Math.PI * 0.5,
      Math.PI * 0.5,
      0
    );
    const safeRadius = NumericalStabilityGuard.clampFinite(headRadiusMeters, 0.04, 0.15, 0.0875);
    const safeSpeed = NumericalStabilityGuard.clampFinite(speedOfSoundMps, 250, 420, 343.2);
    return (safeRadius / safeSpeed) * (safeAzimuth + Math.sin(safeAzimuth));
  }

  /**
   * Constant-power stereo panner preserving acoustic energy (L^2 + R^2 = 1).
   * panStereo ∈ [-1 (full left), +1 (full right)].
   */
  public static computeEqualPowerStereoGains(panStereo: number): { leftGain: number; rightGain: number } {
    const clampedPan = NumericalStabilityGuard.clampSignedUnit(panStereo, 0);
    // Map [-1, +1] -> [0, π/2]
    const theta = (clampedPan + 1) * 0.25 * Math.PI;
    return {
      leftGain: Math.cos(theta),
      rightGain: Math.sin(theta),
    };
  }

  /**
   * Stevens' Power Law loudness scaling: ψ(I) = k * I^a (a ≈ 0.67 for binaural SPL amplitude).
   */
  public static computeStevensPerceivedLoudness(
    linearIntensity: number,
    exponent: number = PSYCHOPHYSICS_CONSTANTS.STEVENS_EXP_LOUDNESS_BINAURAL,
    scaleK: number = 1.0
  ): number {
    const safeIntensity = Math.max(0, NumericalStabilityGuard.sanitizeFinite(linearIntensity, 0));
    if (safeIntensity <= 0) return 0;
    const safeExp = NumericalStabilityGuard.clampFinite(exponent, 0.1, 2.0, 0.67);
    const safeK = Math.max(0, NumericalStabilityGuard.sanitizeFinite(scaleK, 1.0));
    return safeK * Math.pow(safeIntensity, safeExp);
  }

  /**
   * Computes complete psychoacoustic cue metrics between an in-game emitter and listener.
   */
  public static solveBinauralCue(
    emitterPos: SpatialVector3,
    listenerPos: SpatialVector3,
    attenuationAlpha: number = 0.005
  ): BinauralCueVector {
    const dx =
      NumericalStabilityGuard.sanitizeFinite(emitterPos.x, 0) -
      NumericalStabilityGuard.sanitizeFinite(listenerPos.x, 0);
    const dy =
      NumericalStabilityGuard.sanitizeFinite(emitterPos.y, 0) -
      NumericalStabilityGuard.sanitizeFinite(listenerPos.y, 0);
    const dz =
      NumericalStabilityGuard.sanitizeFinite(emitterPos.z, 0) -
      NumericalStabilityGuard.sanitizeFinite(listenerPos.z, 0);

    const distance = Math.hypot(dx, dy, dz);
    const horizontalDist = Math.hypot(dx, dz);
    const azimuthRad =
      horizontalDist > 1e-6 ? Math.atan2(dx, Math.max(1e-6, Math.abs(dz))) : 0;

    const panStereo =
      distance > 0.001
        ? NumericalStabilityGuard.clampSignedUnit(dx / Math.max(10, distance), 0)
        : 0;

    const safeAlpha = Math.max(0, NumericalStabilityGuard.sanitizeFinite(attenuationAlpha, 0.005));
    const distanceAttenuation = NumericalStabilityGuard.clampFinite(
      1 / (1 + distance * safeAlpha),
      BINAURAL_ACOUSTIC_CONSTANTS.MIN_SPATIAL_GAIN,
      1.0,
      1.0
    );

    const { leftGain, rightGain } = this.computeEqualPowerStereoGains(panStereo);
    const itdSeconds = this.computeWoodworthITD(azimuthRad);
    const perceivedLoudnessSones = this.computeStevensPerceivedLoudness(distanceAttenuation);

    return {
      distance,
      azimuthRad,
      panStereo,
      leftGain: leftGain * distanceAttenuation,
      rightGain: rightGain * distanceAttenuation,
      itdSeconds,
      distanceAttenuation,
      perceivedLoudnessSones,
    };
  }
}

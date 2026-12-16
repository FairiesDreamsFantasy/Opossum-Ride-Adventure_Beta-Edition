/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface UltraLowConfig {
  scaleFactor: number;
  label: string;
}

export const ULTRA_LOW_CONSTANTS = {
  DEFAULT_SCALE: 0.15,
  LABEL: "Ultra Low Definition"
};

export * from "./UltraLowScaleThresholds";

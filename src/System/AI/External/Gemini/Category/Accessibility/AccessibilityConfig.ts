/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface AccessibilityProfileConfig {
  speechRate: number;
  pitch: number;
  highContrast: boolean;
  screenReaderAnnouncements: boolean;
  biometricDetailLevel: "Standard" | "Full Scientific";
}

export const DEFAULT_ACCESSIBILITY_CONFIG: AccessibilityProfileConfig = {
  speechRate: 1.1,
  pitch: 0.95,
  highContrast: false,
  screenReaderAnnouncements: true,
  biometricDetailLevel: "Full Scientific"
};

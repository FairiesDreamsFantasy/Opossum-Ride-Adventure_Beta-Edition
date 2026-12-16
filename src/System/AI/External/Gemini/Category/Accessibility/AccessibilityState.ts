/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AccessibilityProfileConfig, DEFAULT_ACCESSIBILITY_CONFIG } from "./AccessibilityConfig";

export class AccessibilityStateManager {
  private static currentConfig: AccessibilityProfileConfig = { ...DEFAULT_ACCESSIBILITY_CONFIG };

  public static updateConfig(partial: Partial<AccessibilityProfileConfig>): AccessibilityProfileConfig {
    this.currentConfig = { ...this.currentConfig, ...partial };
    return this.currentConfig;
  }

  public static getConfig(): AccessibilityProfileConfig {
    return this.currentConfig;
  }
}

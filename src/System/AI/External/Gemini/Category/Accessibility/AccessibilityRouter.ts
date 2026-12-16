/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export class AccessibilityRouter {
  public static routeNarrationRequest(contextTag: string, payload: string): string {
    const cleanTag = (contextTag || "General").trim();
    const cleanPayload = (payload || "").trim();
    return `[Accessibility Routed - ${cleanTag}]: ${cleanPayload}`;
  }
}

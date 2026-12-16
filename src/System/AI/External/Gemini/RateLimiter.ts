/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AIStrength } from "./Defaults";
import { ThinkingLevel } from "./Models";

export interface RateLimitPolicy {
  capacity: number;                  // Max burst tokens in bucket
  refillRatePerSec: number;          // Tokens refilled per second
  minCooldownMs: number;             // Minimum time between consecutive external calls
  maxOutputTokens: number;           // Bound on model output + thinking tokens
  cacheTTLMs: number;                // In-memory query memoization lifetime
  quotaFloorPercent: number;         // Halt when remaining quota is under this percentage
  maxConsecutiveDrifts: number;      // Consecutive drifts tolerated before automatic containment lockout
  driftCooldownMultiplier: number;   // Cooldown multiplier enforced immediately after any drift detection
  driftLockoutMs: number;            // Containment pause duration when drift threshold is reached
  thinkingLevel: ThinkingLevel;      // Calibrated Gemini 3/4 reasoning depth for this strength mode
  strictSanitization: boolean;       // Enforce mandatory pre/post safety gate & auto step-down on drift
}

export const STRENGTH_POLICIES: Record<AIStrength, RateLimitPolicy> = {
  Light: {
    capacity: 3,
    refillRatePerSec: 3 / 60,        // 3 calls/min sustained
    minCooldownMs: 18000,            // 18 seconds cooldown between API hits
    maxOutputTokens: 1024,           // Room for Gemini 4 reasoning + response tokens
    cacheTTLMs: 360000,              // 6 minutes caching
    quotaFloorPercent: 15,           // Reserve 15% remaining quota floor
    maxConsecutiveDrifts: 1,         // Single drift triggers immediate containment pause
    driftCooldownMultiplier: 2.5,
    driftLockoutMs: 60000,           // 60 seconds drift containment lockout
    thinkingLevel: ThinkingLevel.LOW,
    strictSanitization: true
  },
  Medium: {
    capacity: 8,
    refillRatePerSec: 8 / 60,        // 8 calls/min sustained
    minCooldownMs: 8000,             // 8 seconds cooldown
    maxOutputTokens: 2048,           // Room for MEDIUM thinking + complete text responses
    cacheTTLMs: 180000,              // 3 minutes caching
    quotaFloorPercent: 10,           // Reserve 10% remaining quota floor
    maxConsecutiveDrifts: 2,         // Step down to Light on first drift, lock out on 2nd consecutive drift
    driftCooldownMultiplier: 2.0,
    driftLockoutMs: 45000,           // 45 seconds drift containment lockout
    thinkingLevel: ThinkingLevel.MEDIUM,
    strictSanitization: true
  },
  Heavy: {
    capacity: 14,
    refillRatePerSec: 14 / 60,       // 14 calls/min sustained (recalibrated to prevent quota spikes & drift storms)
    minCooldownMs: 4000,             // 4 seconds cooldown
    maxOutputTokens: 4096,           // Room for HIGH thinking + deep synthesis
    cacheTTLMs: 60000,               // 1 minute caching
    quotaFloorPercent: 6,            // Reserve 6% remaining quota floor
    maxConsecutiveDrifts: 3,         // Step down Heavy -> Medium -> Light, lock out at threshold
    driftCooldownMultiplier: 1.75,
    driftLockoutMs: 30000,           // 30 seconds drift containment lockout
    thinkingLevel: ThinkingLevel.HIGH,
    strictSanitization: true
  }
};

export interface DriftEnforcementResult {
  currentStrength: AIStrength;
  downshiftedFrom: AIStrength | null;
  lockoutActive: boolean;
  consecutiveDrifts: number;
  lockoutSec: number;
}

export class TokenBucketRateLimiter {
  private tokens: number;
  private lastRefillTime: number;
  private lastRequestTime: number;
  private currentStrength: AIStrength;
  private consecutiveDrifts: number = 0;
  private totalSessionDrifts: number = 0;
  private driftLockoutUntil: number = 0;
  private autoDownshiftedFrom: AIStrength | null = null;

  constructor(initialStrength: AIStrength = "Medium") {
    this.currentStrength = initialStrength;
    const policy = STRENGTH_POLICIES[initialStrength];
    this.tokens = policy.capacity;
    this.lastRefillTime = Date.now();
    this.lastRequestTime = 0;
  }

  public setStrength(strength: AIStrength, isAutoDownshift: boolean = false): void {
    this.currentStrength = strength;
    const policy = STRENGTH_POLICIES[strength];
    this.tokens = Math.min(this.tokens, policy.capacity);
    if (!isAutoDownshift) {
      this.autoDownshiftedFrom = null;
    }
    console.log(
      `[Quota Protection] AI Strength switched to ${strength} (Capacity: ${policy.capacity}, Cooldown: ${policy.minCooldownMs}ms, DriftCap: ${policy.maxConsecutiveDrifts}, Thinking: ${policy.thinkingLevel}).`
    );
  }

  public getPolicy(): RateLimitPolicy {
    return STRENGTH_POLICIES[this.currentStrength];
  }

  public getStrength(): AIStrength {
    return this.currentStrength;
  }

  public tryConsume(): { allowed: boolean; reason?: string; waitSec?: number } {
    const now = Date.now();
    const policy = STRENGTH_POLICIES[this.currentStrength];

    // Check active Drift Containment Lockout first
    if (now < this.driftLockoutUntil) {
      const waitSec = Math.ceil((this.driftLockoutUntil - now) / 1000);
      return {
        allowed: false,
        reason: `Drift Containment Shield Active (${this.consecutiveDrifts} drift${this.consecutiveDrifts === 1 ? "" : "s"} contained)`,
        waitSec
      };
    }

    // Check minimum cooldown
    const elapsedSinceLast = now - this.lastRequestTime;
    if (elapsedSinceLast < policy.minCooldownMs) {
      const waitSec = Math.ceil((policy.minCooldownMs - elapsedSinceLast) / 1000);
      return { allowed: false, reason: `Throttled by ${this.currentStrength} Cooldown`, waitSec };
    }

    // Refill tokens
    const elapsedSinceRefillSec = (now - this.lastRefillTime) / 1000;
    this.tokens = Math.min(policy.capacity, this.tokens + elapsedSinceRefillSec * policy.refillRatePerSec);
    this.lastRefillTime = now;

    if (this.tokens < 1.0) {
      const waitSec = Math.ceil((1.0 - this.tokens) / policy.refillRatePerSec);
      return { allowed: false, reason: "Token Bucket Depleted", waitSec };
    }

    this.tokens -= 1.0;
    this.lastRequestTime = now;
    return { allowed: true };
  }

  /**
   * Escalates containment when model drift occurs so uncontrolled drift loops cannot burn quota.
   */
  public recordDriftAndEnforce(): DriftEnforcementResult {
    const now = Date.now();
    const previousStrength = this.currentStrength;
    const prePolicy = STRENGTH_POLICIES[previousStrength];

    this.consecutiveDrifts += 1;
    this.totalSessionDrifts += 1;

    // Extend cooldown using drift multiplier so next hit waits longer
    const penaltyExtraMs = Math.round(prePolicy.minCooldownMs * Math.max(0, prePolicy.driftCooldownMultiplier - 1));
    this.lastRequestTime = Math.max(this.lastRequestTime, now) + penaltyExtraMs;

    // Step down strength automatically to stabilize reasoning depth & reduce drift surface
    let downshiftedFrom: AIStrength | null = null;
    if (previousStrength === "Heavy") {
      this.autoDownshiftedFrom = this.autoDownshiftedFrom || "Heavy";
      this.setStrength("Medium", true);
      downshiftedFrom = "Heavy";
    } else if (previousStrength === "Medium") {
      this.autoDownshiftedFrom = this.autoDownshiftedFrom || "Medium";
      this.setStrength("Light", true);
      downshiftedFrom = "Medium";
    }

    // Trigger temporary drift lockout if threshold reached
    if (this.consecutiveDrifts >= prePolicy.maxConsecutiveDrifts) {
      this.driftLockoutUntil = Math.max(this.driftLockoutUntil, now + prePolicy.driftLockoutMs);
    }

    const lockoutActive = now < this.driftLockoutUntil;
    const lockoutSec = lockoutActive ? Math.ceil((this.driftLockoutUntil - now) / 1000) : 0;

    console.warn(
      `[Drift Containment] Consecutive drifts: ${this.consecutiveDrifts}/${prePolicy.maxConsecutiveDrifts}. Strength: ${previousStrength} -> ${this.currentStrength}. Lockout: ${lockoutSec}s.`
    );

    return {
      currentStrength: this.currentStrength,
      downshiftedFrom,
      lockoutActive,
      consecutiveDrifts: this.consecutiveDrifts,
      lockoutSec
    };
  }

  public recordCleanSuccess(): void {
    if (this.consecutiveDrifts > 0) {
      this.consecutiveDrifts = Math.max(0, this.consecutiveDrifts - 1);
    }
  }

  public resetDriftContainment(): void {
    this.consecutiveDrifts = 0;
    this.driftLockoutUntil = 0;
    this.autoDownshiftedFrom = null;
  }

  public getStatus() {
    const now = Date.now();
    const policy = STRENGTH_POLICIES[this.currentStrength];
    const driftLockoutRemainingSec = now < this.driftLockoutUntil
      ? Math.ceil((this.driftLockoutUntil - now) / 1000)
      : 0;
    return {
      strength: this.currentStrength,
      availableTokens: Number(this.tokens.toFixed(2)),
      capacity: policy.capacity,
      cooldownMs: policy.minCooldownMs,
      maxOutputTokens: policy.maxOutputTokens,
      quotaFloorPercent: policy.quotaFloorPercent,
      maxConsecutiveDrifts: policy.maxConsecutiveDrifts,
      consecutiveDrifts: this.consecutiveDrifts,
      totalSessionDrifts: this.totalSessionDrifts,
      thinkingLevel: policy.thinkingLevel,
      isDriftLockoutActive: driftLockoutRemainingSec > 0,
      driftLockoutRemainingSec,
      autoDownshiftedFrom: this.autoDownshiftedFrom
    };
  }
}

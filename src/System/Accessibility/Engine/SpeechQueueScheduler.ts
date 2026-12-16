/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SPEECH_QUEUE_CONSTANTS } from "./General/SensoryThresholds";
import { NumericalStabilityGuard } from "./NumericalStabilityGuard";

export type SpeechPriorityTier = "CRITICAL" | "USER_COMMAND" | "GAMEPLAY_STATUS" | "AMBIENT_HINT";

export interface SpeechQueueItem {
  readonly id: string;
  readonly text: string;
  readonly priority: SpeechPriorityTier;
  readonly enqueuedAtMs: number;
}

export interface QueuingStabilityMetrics {
  readonly arrivalRatePerSec: number;
  readonly serviceRatePerSec: number;
  readonly utilizationRho: number;
  readonly isStableQueue: boolean;
  readonly expectedWaitTimeSec: number;
  readonly expectedQueueLength: number;
}

const PRIORITY_WEIGHT: Record<SpeechPriorityTier, number> = {
  CRITICAL: 4,
  USER_COMMAND: 3,
  GAMEPLAY_STATUS: 2,
  AMBIENT_HINT: 1,
};

/**
 * Deterministic Speech Queue Scheduler & Queuing-Theory Stability Analyzer.
 * Models screen reader announcement streams via M/M/1 and M/D/1 queuing equations
 * to prevent speech saturation, truncation, and unbounded queue latency.
 */
export class SpeechQueueScheduler {
  private readonly queue: SpeechQueueItem[] = [];
  private lastAcceptedAtMs = 0;

  /**
   * Computes deterministic utterance duration (seconds) from text length and WPM.
   */
  public static estimateUtteranceDurationSec(text: string, wpm: number = SPEECH_QUEUE_CONSTANTS.DEFAULT_WPM): number {
    const cleanLen = (text || "").trim().length;
    if (cleanLen === 0) return 0;
    const safeWpm = NumericalStabilityGuard.clampFinite(
      wpm,
      SPEECH_QUEUE_CONSTANTS.MIN_WPM,
      SPEECH_QUEUE_CONSTANTS.MAX_WPM,
      SPEECH_QUEUE_CONSTANTS.DEFAULT_WPM
    );
    const words = cleanLen / SPEECH_QUEUE_CONSTANTS.AVERAGE_CHARS_PER_WORD;
    return Math.max(0.25, (words / safeWpm) * 60);
  }

  /**
   * Evaluates M/M/1 (exponential service) or M/D/1 (deterministic service) queue stability.
   * Ensures ρ = λ / μ < 1 to guarantee finite waiting time W_q.
   */
  public static evaluateQueueStability(
    arrivalRatePerSec: number,
    meanUtteranceDurationSec: number,
    deterministicService: boolean = true
  ): QueuingStabilityMetrics {
    const lambda = Math.max(0, NumericalStabilityGuard.sanitizeFinite(arrivalRatePerSec, 0));
    const safeMeanServiceSec = Math.max(0.1, NumericalStabilityGuard.sanitizeFinite(meanUtteranceDurationSec, 1.0));
    const mu = 1 / safeMeanServiceSec;
    const rho = NumericalStabilityGuard.safeDivide(lambda, mu, 0);
    const isStableQueue = rho < SPEECH_QUEUE_CONSTANTS.MAX_SAFE_UTILIZATION_RHO;

    if (lambda === 0 || rho === 0) {
      return {
        arrivalRatePerSec: lambda,
        serviceRatePerSec: mu,
        utilizationRho: 0,
        isStableQueue: true,
        expectedWaitTimeSec: 0,
        expectedQueueLength: 0,
      };
    }

    // Clamp effective rho below 1 to keep analytical preview bounded when overloaded
    const boundedRho = Math.min(0.98, rho);
    const mm1WaitSec = NumericalStabilityGuard.safeDivide(boundedRho, mu * (1 - boundedRho), 30);
    const expectedWaitTimeSec = deterministicService ? mm1WaitSec * 0.5 : mm1WaitSec;
    const expectedQueueLength = lambda * expectedWaitTimeSec;

    return {
      arrivalRatePerSec: lambda,
      serviceRatePerSec: mu,
      utilizationRho: rho,
      isStableQueue,
      expectedWaitTimeSec,
      expectedQueueLength,
    };
  }

  /**
   * Enqueues an announcement while enforcing anti-burst throttling and priority ordering.
   * Returns true if accepted into the bounded priority queue.
   */
  public enqueue(
    item: SpeechQueueItem,
    minBurstIntervalMs: number = 120,
    maxQueueDepth: number = 16
  ): boolean {
    const safeText = (item.text || "").trim();
    if (!safeText) return false;

    const timestampMs = NumericalStabilityGuard.guardMonotonicTimestampMs(
      item.enqueuedAtMs,
      this.lastAcceptedAtMs
    );

    if (
      item.priority !== "CRITICAL" &&
      item.priority !== "USER_COMMAND" &&
      this.lastAcceptedAtMs > 0 &&
      timestampMs - this.lastAcceptedAtMs < Math.max(0, minBurstIntervalMs)
    ) {
      return false;
    }

    const cap = Math.max(1, Math.min(64, Math.floor(maxQueueDepth)));
    if (this.queue.length >= cap) {
      // Evict lowest-priority oldest entry only if incoming item outranks it
      let lowestIdx = -1;
      let lowestScore = PRIORITY_WEIGHT[item.priority];
      for (let i = 0; i < this.queue.length; i++) {
        const score = PRIORITY_WEIGHT[this.queue[i].priority];
        if (score < lowestScore) {
          lowestScore = score;
          lowestIdx = i;
        }
      }
      if (lowestIdx === -1) return false;
      this.queue.splice(lowestIdx, 1);
    }

    this.queue.push({ ...item, text: safeText, enqueuedAtMs: timestampMs });
    this.queue.sort((a, b) => {
      const prioDiff = PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
      return prioDiff !== 0 ? prioDiff : a.enqueuedAtMs - b.enqueuedAtMs;
    });

    this.lastAcceptedAtMs = timestampMs;
    return true;
  }

  public dequeueNext(): SpeechQueueItem | undefined {
    return this.queue.shift();
  }

  public clearAll(): void {
    this.queue.length = 0;
  }

  public get depth(): number {
    return this.queue.length;
  }
}

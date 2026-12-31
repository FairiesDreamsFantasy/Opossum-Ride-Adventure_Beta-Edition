/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Shared Type Definitions for Individual Named & Wild Moose Ethology AI Profiles.
 */

import { Opponent, ObstacleItem } from "../../../../../../../types";
import { MooseHabitatThermodynamics } from "../Thermodynamics";
import { ResolvedMooseLateralSurface } from "../Surface_Acoustics";

export type MooseVocalIntent =
  | "none"
  | "bellow"
  | "grunt"
  | "snort"
  | "moo"
  | "splash";

export interface IndividualMooseTickContext {
  readonly opp: Opponent;
  readonly deltaSec: number;
  readonly playerZ: number;
  readonly playerLane: number;
  readonly playerSpeed: number;
  readonly selectedOpossumId: string;
  readonly placeId: string;
  readonly levelId: number;
  readonly habitat: MooseHabitatThermodynamics;
  readonly surface: ResolvedMooseLateralSurface;
  readonly hotspotRisk: number;
  readonly echoReverbFactor: number;
  readonly obstacleAhead: ObstacleItem | null;
  readonly timeToObstacleSec: number | null;
  readonly nearestHerdForceX: number;
  readonly bodyHeatLoad: number;
  readonly stamina: number;
  readonly arousal: number;
}

export interface IndividualMooseDecision {
  readonly desiredSpeed: number;
  readonly desiredLane: number;
  readonly desiredMooseState: NonNullable<Opponent["mooseState"]>;
  readonly shouldCharge: boolean;
  readonly shouldLeapObstacle: boolean;
  readonly shouldSwimOrWade: boolean;
  readonly submergedForaging: boolean;
  readonly vocalIntent: MooseVocalIntent;
  readonly arousalDelta: number;
  readonly narrativeHint?: string;
}

export interface IndividualMooseAIProfile {
  readonly id: string;
  readonly name: string;
  readonly mooseType: "Bull" | "Cow";
  readonly isWildProfile: boolean;
  readonly shoulderHeightM: number;
  readonly massKg: number;
  readonly baseTrotSpeed: number;
  readonly maxChargeSpeed: number;
  readonly baseAggression: number;
  readonly acousticSensitivity: number;
  readonly swerveSkill: number;
  readonly leapAgility: number;
  readonly staminaCapacity: number;
  readonly aquaticAffinity: number;
  evaluateUtility(ctx: IndividualMooseTickContext): IndividualMooseDecision;
}

export function computeSharedObstacleSteer(
  ctx: IndividualMooseTickContext,
  leapAgility: number,
  arousalThreshold: number
): { desiredLane: number; shouldLeapObstacle: boolean } {
  let desiredLane = ctx.opp.lane;
  let shouldLeapObstacle = false;
  const distToPlayer = Math.abs(ctx.opp.z - ctx.playerZ);

  if (ctx.obstacleAhead && ctx.timeToObstacleSec !== null && ctx.timeToObstacleSec < 1.38) {
    const canLeap =
      (ctx.obstacleAhead.type === "rock" || ctx.obstacleAhead.type === "triangular_stone_fence") &&
      ctx.surface.kineticFrictionMu >= 0.5 &&
      ctx.stamina > 0.24;

    if (canLeap && (ctx.arousal > arousalThreshold || leapAgility > 0.72)) {
      shouldLeapObstacle = true;
    } else {
      const preferredDir = ctx.nearestHerdForceX >= 0 ? 1 : -1;
      const candidate = Math.max(-1, Math.min(1, ctx.opp.lane + preferredDir));
      desiredLane = candidate === ctx.opp.lane ? (ctx.opp.lane === 0 ? 1 : 0) : candidate;
    }
  } else if (Math.abs(ctx.nearestHerdForceX) > 0.36 && distToPlayer > 20) {
    desiredLane = Math.max(-1, Math.min(1, ctx.opp.lane + Math.sign(ctx.nearestHerdForceX)));
  }

  return { desiredLane, shouldLeapObstacle };
}

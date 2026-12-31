/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Payton (Bull Moose) — Assertive High-Momentum Bull AI (ridden by Female monkeys).
 */

import {
  IndividualMooseAIProfile,
  IndividualMooseDecision,
  IndividualMooseTickContext,
  computeSharedObstacleSteer
} from "./types";
import { evaluateAquaticThermoregulationDrive } from "../Thermodynamics";

export const PAYTON_MOOSE_AI: IndividualMooseAIProfile = {
  id: "payton",
  name: "Payton",
  mooseType: "Bull",
  isWildProfile: false,
  shoulderHeightM: 2.09,
  massKg: 572,
  baseTrotSpeed: 6.8,
  maxChargeSpeed: 18.4,
  baseAggression: 0.72,
  acousticSensitivity: 0.7,
  swerveSkill: 0.68,
  leapAgility: 0.67,
  staminaCapacity: 1.2,
  aquaticAffinity: 0.74,

  evaluateUtility(ctx: IndividualMooseTickContext): IndividualMooseDecision {
    const distToPlayer = Math.abs(ctx.opp.z - ctx.playerZ);
    let { desiredLane, shouldLeapObstacle } = computeSharedObstacleSteer(ctx, this.leapAgility, 0.5);
    const aquaticDrive = evaluateAquaticThermoregulationDrive(
      ctx.habitat,
      ctx.bodyHeatLoad,
      this.aquaticAffinity
    );

    if (aquaticDrive.shouldSeekWater && distToPlayer > 34 && ctx.arousal < 0.48) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.45 * ctx.surface.strideDamping,
        desiredLane: ctx.opp.lane === 0 ? 1 : desiredLane,
        desiredMooseState: "idle",
        shouldCharge: false,
        shouldLeapObstacle: false,
        shouldSwimOrWade: true,
        submergedForaging: aquaticDrive.submergedForagingActive,
        vocalIntent: ctx.surface.isAquaticFooting ? "splash" : "none",
        arousalDelta: -0.14 * ctx.deltaSec
      };
    }

    const proximityStimulus = distToPlayer < 96 ? 1 - distToPlayer / 96 : 0;
    const netArousalDelta =
      (proximityStimulus * (0.4 + this.baseAggression * 0.44) +
        ctx.hotspotRisk * 0.32 +
        ctx.echoReverbFactor * this.acousticSensitivity * 0.3 -
        0.13) *
      ctx.deltaSec;
    const effectiveArousal = Math.max(0, Math.min(1, ctx.arousal + netArousalDelta));

    if (ctx.stamina < 0.13) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.54 * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: "snorting",
        shouldCharge: false,
        shouldLeapObstacle,
        shouldSwimOrWade: ctx.surface.isAquaticFooting,
        submergedForaging: false,
        vocalIntent: "snort",
        arousalDelta: -0.16 * ctx.deltaSec
      };
    }

    if (effectiveArousal >= 0.58 && distToPlayer < 98) {
      if (distToPlayer > 13 && distToPlayer < 68 && !ctx.obstacleAhead && effectiveArousal > 0.7) {
        desiredLane = ctx.playerLane;
      }
      return {
        desiredSpeed: this.maxChargeSpeed * (0.83 + effectiveArousal * 0.17) * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: effectiveArousal > 0.8 ? "charging_wildly" : "ramming",
        shouldCharge: true,
        shouldLeapObstacle,
        shouldSwimOrWade: false,
        submergedForaging: false,
        vocalIntent: effectiveArousal > 0.76 ? "bellow" : "grunt",
        arousalDelta: netArousalDelta
      };
    }

    return {
      desiredSpeed: this.baseTrotSpeed * ctx.surface.strideDamping,
      desiredLane,
      desiredMooseState: effectiveArousal >= 0.38 ? "bellowing" : "idle",
      shouldCharge: false,
      shouldLeapObstacle,
      shouldSwimOrWade: ctx.surface.isAquaticFooting,
      submergedForaging: false,
      vocalIntent: effectiveArousal >= 0.38 ? "bellow" : "none",
      arousalDelta: netArousalDelta
    };
  }
};

/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Ethan (Bull Moose) — Swift Sprinter & High-Agility Bull AI.
 */

import {
  IndividualMooseAIProfile,
  IndividualMooseDecision,
  IndividualMooseTickContext,
  computeSharedObstacleSteer
} from "./types";
import { evaluateAquaticThermoregulationDrive } from "../Thermodynamics";

export const ETHAN_MOOSE_AI: IndividualMooseAIProfile = {
  id: "ethan",
  name: "Ethan",
  mooseType: "Bull",
  isWildProfile: false,
  shoulderHeightM: 2.02,
  massKg: 512,
  baseTrotSpeed: 6.6,
  maxChargeSpeed: 17.8,
  baseAggression: 0.61,
  acousticSensitivity: 0.74,
  swerveSkill: 0.74,
  leapAgility: 0.73,
  staminaCapacity: 1.12,
  aquaticAffinity: 0.8,

  evaluateUtility(ctx: IndividualMooseTickContext): IndividualMooseDecision {
    const distToPlayer = Math.abs(ctx.opp.z - ctx.playerZ);
    let { desiredLane, shouldLeapObstacle } = computeSharedObstacleSteer(ctx, this.leapAgility, 0.52);
    const aquaticDrive = evaluateAquaticThermoregulationDrive(
      ctx.habitat,
      ctx.bodyHeatLoad,
      this.aquaticAffinity
    );

    if (aquaticDrive.shouldSeekWater && distToPlayer > 30 && ctx.arousal < 0.5) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.46 * ctx.surface.strideDamping,
        desiredLane: ctx.opp.lane === 0 ? 1 : desiredLane,
        desiredMooseState: "idle",
        shouldCharge: false,
        shouldLeapObstacle: false,
        shouldSwimOrWade: true,
        submergedForaging: aquaticDrive.submergedForagingActive,
        vocalIntent: ctx.surface.isAquaticFooting ? "splash" : "none",
        arousalDelta: -0.15 * ctx.deltaSec
      };
    }

    const proximityStimulus = distToPlayer < 94 ? 1 - distToPlayer / 94 : 0;
    const netArousalDelta =
      (proximityStimulus * (0.36 + this.baseAggression * 0.42) +
        ctx.hotspotRisk * 0.3 +
        ctx.echoReverbFactor * this.acousticSensitivity * 0.32 -
        0.15) *
      ctx.deltaSec;
    const effectiveArousal = Math.max(0, Math.min(1, ctx.arousal + netArousalDelta));

    if (ctx.stamina < 0.14) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.52 * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: "snorting",
        shouldCharge: false,
        shouldLeapObstacle,
        shouldSwimOrWade: ctx.surface.isAquaticFooting,
        submergedForaging: false,
        vocalIntent: "snort",
        arousalDelta: -0.17 * ctx.deltaSec
      };
    }

    if (effectiveArousal >= 0.6 && distToPlayer < 95) {
      if (distToPlayer > 14 && distToPlayer < 66 && !ctx.obstacleAhead && effectiveArousal > 0.72) {
        desiredLane = ctx.playerLane;
      }
      return {
        desiredSpeed: this.maxChargeSpeed * (0.82 + effectiveArousal * 0.18) * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: effectiveArousal > 0.84 ? "charging_wildly" : "charging",
        shouldCharge: true,
        shouldLeapObstacle,
        shouldSwimOrWade: false,
        submergedForaging: false,
        vocalIntent: effectiveArousal > 0.82 ? "bellow" : "grunt",
        arousalDelta: netArousalDelta
      };
    }

    return {
      desiredSpeed: this.baseTrotSpeed * ctx.surface.strideDamping,
      desiredLane,
      desiredMooseState: effectiveArousal >= 0.42 ? "bellowing" : "idle",
      shouldCharge: false,
      shouldLeapObstacle,
      shouldSwimOrWade: ctx.surface.isAquaticFooting,
      submergedForaging: false,
      vocalIntent: effectiveArousal >= 0.42 ? "bellow" : "none",
      arousalDelta: netArousalDelta
    };
  }
};

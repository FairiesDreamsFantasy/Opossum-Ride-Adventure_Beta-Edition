/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Darrell (Bull Moose) — Steady, Heavy-Set Territorial Flanker AI.
 */

import {
  IndividualMooseAIProfile,
  IndividualMooseDecision,
  IndividualMooseTickContext,
  computeSharedObstacleSteer
} from "./types";
import { evaluateAquaticThermoregulationDrive } from "../Thermodynamics";

export const DARRELL_MOOSE_AI: IndividualMooseAIProfile = {
  id: "darrell",
  name: "Darrell",
  mooseType: "Bull",
  isWildProfile: false,
  shoulderHeightM: 2.04,
  massKg: 538,
  baseTrotSpeed: 6.0,
  maxChargeSpeed: 16.4,
  baseAggression: 0.58,
  acousticSensitivity: 0.68,
  swerveSkill: 0.62,
  leapAgility: 0.59,
  staminaCapacity: 1.18,
  aquaticAffinity: 0.78,

  evaluateUtility(ctx: IndividualMooseTickContext): IndividualMooseDecision {
    const distToPlayer = Math.abs(ctx.opp.z - ctx.playerZ);
    let { desiredLane, shouldLeapObstacle } = computeSharedObstacleSteer(ctx, this.leapAgility, 0.56);
    const aquaticDrive = evaluateAquaticThermoregulationDrive(
      ctx.habitat,
      ctx.bodyHeatLoad,
      this.aquaticAffinity
    );

    if (aquaticDrive.shouldSeekWater && distToPlayer > 32 && ctx.arousal < 0.52) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.44 * ctx.surface.strideDamping,
        desiredLane: ctx.opp.lane === 0 ? -1 : desiredLane,
        desiredMooseState: "idle",
        shouldCharge: false,
        shouldLeapObstacle: false,
        shouldSwimOrWade: true,
        submergedForaging: aquaticDrive.submergedForagingActive,
        vocalIntent: ctx.surface.isAquaticFooting ? "splash" : "none",
        arousalDelta: -0.14 * ctx.deltaSec
      };
    }

    const proximityStimulus = distToPlayer < 88 ? 1 - distToPlayer / 88 : 0;
    const netArousalDelta =
      (proximityStimulus * (0.34 + this.baseAggression * 0.4) +
        ctx.hotspotRisk * 0.28 +
        ctx.echoReverbFactor * this.acousticSensitivity * 0.28 -
        0.15) *
      ctx.deltaSec;
    const effectiveArousal = Math.max(0, Math.min(1, ctx.arousal + netArousalDelta));

    if (ctx.stamina < 0.14) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.5 * ctx.surface.strideDamping,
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

    if (effectiveArousal >= 0.62 && distToPlayer < 92) {
      if (distToPlayer > 16 && distToPlayer < 60 && !ctx.obstacleAhead && effectiveArousal > 0.74) {
        desiredLane = ctx.playerLane;
      }
      return {
        desiredSpeed: this.maxChargeSpeed * (0.8 + effectiveArousal * 0.2) * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: "charging",
        shouldCharge: true,
        shouldLeapObstacle,
        shouldSwimOrWade: false,
        submergedForaging: false,
        vocalIntent: effectiveArousal > 0.8 ? "bellow" : "grunt",
        arousalDelta: netArousalDelta
      };
    }

    return {
      desiredSpeed: this.baseTrotSpeed * (effectiveArousal >= 0.4 ? 0.8 : 1.0) * ctx.surface.strideDamping,
      desiredLane,
      desiredMooseState: effectiveArousal >= 0.4 ? "bellowing" : "idle",
      shouldCharge: false,
      shouldLeapObstacle,
      shouldSwimOrWade: ctx.surface.isAquaticFooting,
      submergedForaging: false,
      vocalIntent: effectiveArousal >= 0.4 ? "grunt" : "none",
      arousalDelta: netArousalDelta
    };
  }
};

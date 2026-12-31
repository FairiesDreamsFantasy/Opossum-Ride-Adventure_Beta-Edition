/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Omarosa (Cow Moose) — Agile Defensive Cow Moose AI (ridden by Male monkeys).
 */

import {
  IndividualMooseAIProfile,
  IndividualMooseDecision,
  IndividualMooseTickContext,
  computeSharedObstacleSteer
} from "./types";
import { evaluateAquaticThermoregulationDrive } from "../Thermodynamics";

export const OMAROSA_MOOSE_AI: IndividualMooseAIProfile = {
  id: "omarosa",
  name: "Omarosa",
  mooseType: "Cow",
  isWildProfile: false,
  shoulderHeightM: 1.9,
  massKg: 422,
  baseTrotSpeed: 6.2,
  maxChargeSpeed: 15.8,
  baseAggression: 0.46,
  acousticSensitivity: 0.82,
  swerveSkill: 0.82,
  leapAgility: 0.78,
  staminaCapacity: 1.08,
  aquaticAffinity: 0.88,

  evaluateUtility(ctx: IndividualMooseTickContext): IndividualMooseDecision {
    const distToPlayer = Math.abs(ctx.opp.z - ctx.playerZ);
    const { desiredLane, shouldLeapObstacle } = computeSharedObstacleSteer(ctx, this.leapAgility, 0.54);
    const aquaticDrive = evaluateAquaticThermoregulationDrive(
      ctx.habitat,
      ctx.bodyHeatLoad,
      this.aquaticAffinity
    );

    if (aquaticDrive.shouldSeekWater && distToPlayer > 28 && ctx.arousal < 0.54) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.44 * ctx.surface.strideDamping,
        desiredLane: ctx.opp.lane === 0 ? -1 : desiredLane,
        desiredMooseState: "idle",
        shouldCharge: false,
        shouldLeapObstacle: false,
        shouldSwimOrWade: true,
        submergedForaging: aquaticDrive.submergedForagingActive,
        vocalIntent: ctx.surface.isAquaticFooting ? "splash" : "none",
        arousalDelta: -0.16 * ctx.deltaSec
      };
    }

    const proximityStimulus = distToPlayer < 86 ? 1 - distToPlayer / 86 : 0;
    const netArousalDelta =
      (proximityStimulus * (0.3 + this.baseAggression * 0.42) +
        ctx.hotspotRisk * 0.25 +
        ctx.echoReverbFactor * this.acousticSensitivity * 0.34 -
        0.16) *
      ctx.deltaSec;
    const effectiveArousal = Math.max(0, Math.min(1, ctx.arousal + netArousalDelta));

    if (ctx.stamina < 0.14) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.5 * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: "mooing",
        shouldCharge: false,
        shouldLeapObstacle,
        shouldSwimOrWade: ctx.surface.isAquaticFooting,
        submergedForaging: false,
        vocalIntent: "moo",
        arousalDelta: -0.18 * ctx.deltaSec
      };
    }

    if (effectiveArousal >= 0.66 && distToPlayer < 88) {
      return {
        desiredSpeed: this.maxChargeSpeed * (0.8 + effectiveArousal * 0.2) * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: "charging",
        shouldCharge: true,
        shouldLeapObstacle,
        shouldSwimOrWade: false,
        submergedForaging: false,
        vocalIntent: "snort",
        arousalDelta: netArousalDelta
      };
    }

    return {
      desiredSpeed: this.baseTrotSpeed * ctx.surface.strideDamping,
      desiredLane,
      desiredMooseState: effectiveArousal >= 0.44 ? "snorting" : "idle",
      shouldCharge: false,
      shouldLeapObstacle,
      shouldSwimOrWade: ctx.surface.isAquaticFooting,
      submergedForaging: false,
      vocalIntent: effectiveArousal >= 0.44 ? "moo" : "none",
      arousalDelta: netArousalDelta
    };
  }
};

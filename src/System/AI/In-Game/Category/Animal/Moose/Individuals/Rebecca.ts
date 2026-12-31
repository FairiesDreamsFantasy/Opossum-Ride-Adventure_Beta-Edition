/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Rebecca (Cow Moose) — Vigilant Acoustic-Sensitive Cow Moose AI.
 */

import {
  IndividualMooseAIProfile,
  IndividualMooseDecision,
  IndividualMooseTickContext,
  computeSharedObstacleSteer
} from "./types";
import { evaluateAquaticThermoregulationDrive } from "../Thermodynamics";

export const REBECCA_MOOSE_AI: IndividualMooseAIProfile = {
  id: "rebecca",
  name: "Rebecca",
  mooseType: "Cow",
  isWildProfile: false,
  shoulderHeightM: 1.87,
  massKg: 408,
  baseTrotSpeed: 5.9,
  maxChargeSpeed: 15.1,
  baseAggression: 0.38,
  acousticSensitivity: 0.88,
  swerveSkill: 0.84,
  leapAgility: 0.76,
  staminaCapacity: 1.04,
  aquaticAffinity: 0.92,

  evaluateUtility(ctx: IndividualMooseTickContext): IndividualMooseDecision {
    const distToPlayer = Math.abs(ctx.opp.z - ctx.playerZ);
    const { desiredLane, shouldLeapObstacle } = computeSharedObstacleSteer(ctx, this.leapAgility, 0.58);
    const aquaticDrive = evaluateAquaticThermoregulationDrive(
      ctx.habitat,
      ctx.bodyHeatLoad,
      this.aquaticAffinity
    );

    if (aquaticDrive.shouldSeekWater && distToPlayer > 26 && ctx.arousal < 0.56) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.42 * ctx.surface.strideDamping,
        desiredLane: ctx.opp.lane === 0 ? 1 : desiredLane,
        desiredMooseState: "idle",
        shouldCharge: false,
        shouldLeapObstacle: false,
        shouldSwimOrWade: true,
        submergedForaging: aquaticDrive.submergedForagingActive,
        vocalIntent: ctx.surface.isAquaticFooting ? "splash" : "none",
        arousalDelta: -0.17 * ctx.deltaSec
      };
    }

    const proximityStimulus = distToPlayer < 82 ? 1 - distToPlayer / 82 : 0;
    const netArousalDelta =
      (proximityStimulus * (0.28 + this.baseAggression * 0.38) +
        ctx.hotspotRisk * 0.24 +
        ctx.echoReverbFactor * this.acousticSensitivity * 0.36 -
        0.17) *
      ctx.deltaSec;
    const effectiveArousal = Math.max(0, Math.min(1, ctx.arousal + netArousalDelta));

    if (ctx.stamina < 0.15) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.48 * ctx.surface.strideDamping,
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

    if (effectiveArousal >= 0.7 && distToPlayer < 84) {
      return {
        desiredSpeed: this.maxChargeSpeed * (0.78 + effectiveArousal * 0.22) * ctx.surface.strideDamping,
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
      desiredMooseState: effectiveArousal >= 0.46 ? "snorting" : "idle",
      shouldCharge: false,
      shouldLeapObstacle,
      shouldSwimOrWade: ctx.surface.isAquaticFooting,
      submergedForaging: false,
      vocalIntent: effectiveArousal >= 0.46 ? "moo" : "none",
      arousalDelta: netArousalDelta
    };
  }
};

/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Susanna-Belili (Cow Moose) — High-Endurance Aquatic-Loving Cow Moose AI.
 */

import {
  IndividualMooseAIProfile,
  IndividualMooseDecision,
  IndividualMooseTickContext,
  computeSharedObstacleSteer
} from "./types";
import { evaluateAquaticThermoregulationDrive } from "../Thermodynamics";

export const SUSANNA_BELILI_MOOSE_AI: IndividualMooseAIProfile = {
  id: "susanna_belili",
  name: "Susanna-Belili",
  mooseType: "Cow",
  isWildProfile: false,
  shoulderHeightM: 1.91,
  massKg: 430,
  baseTrotSpeed: 6.1,
  maxChargeSpeed: 15.6,
  baseAggression: 0.44,
  acousticSensitivity: 0.78,
  swerveSkill: 0.8,
  leapAgility: 0.75,
  staminaCapacity: 1.16,
  aquaticAffinity: 0.94,

  evaluateUtility(ctx: IndividualMooseTickContext): IndividualMooseDecision {
    const distToPlayer = Math.abs(ctx.opp.z - ctx.playerZ);
    const { desiredLane, shouldLeapObstacle } = computeSharedObstacleSteer(ctx, this.leapAgility, 0.56);
    const aquaticDrive = evaluateAquaticThermoregulationDrive(
      ctx.habitat,
      ctx.bodyHeatLoad,
      this.aquaticAffinity
    );

    if (aquaticDrive.shouldSeekWater && distToPlayer > 24 && ctx.arousal < 0.58) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.44 * ctx.surface.strideDamping,
        desiredLane: ctx.opp.lane === 0 ? -1 : desiredLane,
        desiredMooseState: "idle",
        shouldCharge: false,
        shouldLeapObstacle: false,
        shouldSwimOrWade: true,
        submergedForaging: aquaticDrive.submergedForagingActive,
        vocalIntent: ctx.surface.isAquaticFooting ? "splash" : "none",
        arousalDelta: -0.17 * ctx.deltaSec
      };
    }

    const proximityStimulus = distToPlayer < 88 ? 1 - distToPlayer / 88 : 0;
    const netArousalDelta =
      (proximityStimulus * (0.31 + this.baseAggression * 0.4) +
        ctx.hotspotRisk * 0.27 +
        ctx.echoReverbFactor * this.acousticSensitivity * 0.31 -
        0.15) *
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

    if (effectiveArousal >= 0.66 && distToPlayer < 90) {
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

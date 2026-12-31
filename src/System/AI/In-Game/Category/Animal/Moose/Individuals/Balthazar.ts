/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Balthazar (Gold Bull Moose) — 7.0 ft (2.1336 m) Boss Villain AI.
 * High-mass territorial juggernaut with aggressive lane intercept, deep bellows,
 * and relentless burst-charge stamina.
 */

import {
  IndividualMooseAIProfile,
  IndividualMooseDecision,
  IndividualMooseTickContext,
  computeSharedObstacleSteer
} from "./types";
import { evaluateAquaticThermoregulationDrive } from "../Thermodynamics";

export const BALTHAZAR_MOOSE_AI: IndividualMooseAIProfile = {
  id: "balthazar",
  name: "Balthazar",
  mooseType: "Bull",
  isWildProfile: false,
  shoulderHeightM: 2.1336, // Exactly 7.0 ft
  massKg: 665,
  baseTrotSpeed: 7.4,
  maxChargeSpeed: 19.8,
  baseAggression: 0.9,
  acousticSensitivity: 0.62,
  swerveSkill: 0.66,
  leapAgility: 0.71,
  staminaCapacity: 1.32,
  aquaticAffinity: 0.58,

  evaluateUtility(ctx: IndividualMooseTickContext): IndividualMooseDecision {
    const distToPlayer = Math.abs(ctx.opp.z - ctx.playerZ);
    let { desiredLane, shouldLeapObstacle } = computeSharedObstacleSteer(ctx, this.leapAgility, 0.48);

    const aquaticDrive = evaluateAquaticThermoregulationDrive(
      ctx.habitat,
      ctx.bodyHeatLoad,
      this.aquaticAffinity
    );

    if (aquaticDrive.shouldSeekWater && ctx.bodyHeatLoad > 0.84 && distToPlayer > 52 && ctx.arousal < 0.42) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.52 * ctx.surface.strideDamping,
        desiredLane: ctx.opp.lane === 0 ? -1 : desiredLane,
        desiredMooseState: "idle",
        shouldCharge: false,
        shouldLeapObstacle: false,
        shouldSwimOrWade: true,
        submergedForaging: aquaticDrive.submergedForagingActive,
        vocalIntent: ctx.surface.isAquaticFooting ? "splash" : "grunt",
        arousalDelta: -0.09 * ctx.deltaSec,
        narrativeHint: `Balthazar pauses briefly at the ${ctx.habitat.aquaticBodyType} edge before resuming patrol.`
      };
    }

    const proximityStimulus = distToPlayer < 110 ? 1 - distToPlayer / 110 : 0;
    const echoStimulus = ctx.echoReverbFactor * this.acousticSensitivity * 0.34;
    const netArousalDelta =
      (proximityStimulus * (0.46 + this.baseAggression * 0.48) +
        ctx.hotspotRisk * 0.36 +
        echoStimulus -
        0.1) *
      ctx.deltaSec;
    const effectiveArousal = Math.max(0, Math.min(1, ctx.arousal + netArousalDelta));

    if (ctx.stamina < 0.12) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.58 * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: "snorting",
        shouldCharge: false,
        shouldLeapObstacle,
        shouldSwimOrWade: ctx.surface.isAquaticFooting,
        submergedForaging: false,
        vocalIntent: "snort",
        arousalDelta: -0.14 * ctx.deltaSec
      };
    }

    if (effectiveArousal >= 0.5 && distToPlayer < 108) {
      if (distToPlayer > 12 && distToPlayer < 78 && !ctx.obstacleAhead) {
        desiredLane = ctx.playerLane;
      }
      return {
        desiredSpeed: this.maxChargeSpeed * (0.85 + effectiveArousal * 0.15) * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: effectiveArousal > 0.78 ? "charging_wildly" : "ramming",
        shouldCharge: true,
        shouldLeapObstacle,
        shouldSwimOrWade: false,
        submergedForaging: false,
        vocalIntent: effectiveArousal > 0.74 ? "bellow" : "grunt",
        arousalDelta: netArousalDelta
      };
    }

    if (effectiveArousal >= 0.32 && distToPlayer < 88) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.88 * ctx.surface.strideDamping,
        desiredLane,
        desiredMooseState: "bellowing",
        shouldCharge: false,
        shouldLeapObstacle,
        shouldSwimOrWade: ctx.surface.isAquaticFooting,
        submergedForaging: false,
        vocalIntent: "bellow",
        arousalDelta: netArousalDelta
      };
    }

    return {
      desiredSpeed: this.baseTrotSpeed * ctx.surface.strideDamping,
      desiredLane,
      desiredMooseState: "idle",
      shouldCharge: false,
      shouldLeapObstacle,
      shouldSwimOrWade: ctx.surface.isAquaticFooting,
      submergedForaging: false,
      vocalIntent: "none",
      arousalDelta: netArousalDelta
    };
  }
};

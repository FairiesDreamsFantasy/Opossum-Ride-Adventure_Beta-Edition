/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Angelica (Cow Moose) — Gentle Companion & Cleaning Moose AI.
 * Keeps lane 1 clear when accompanying Amara Qin and gently wades/browsers otherwise.
 */

import {
  IndividualMooseAIProfile,
  IndividualMooseDecision,
  IndividualMooseTickContext,
  computeSharedObstacleSteer
} from "./types";
import { evaluateAquaticThermoregulationDrive } from "../Thermodynamics";

export const ANGELICA_MOOSE_AI: IndividualMooseAIProfile = {
  id: "angelica",
  name: "Angelica",
  mooseType: "Cow",
  isWildProfile: false,
  shoulderHeightM: 1.84,
  massKg: 392,
  baseTrotSpeed: 4.0,
  maxChargeSpeed: 7.5,
  baseAggression: 0.08,
  acousticSensitivity: 0.45,
  swerveSkill: 0.88,
  leapAgility: 0.62,
  staminaCapacity: 1.15,
  aquaticAffinity: 0.9,

  evaluateUtility(ctx: IndividualMooseTickContext): IndividualMooseDecision {
    if (ctx.opp.isCleaning || ctx.selectedOpossumId === "amara_qin") {
      return {
        desiredSpeed: 0,
        desiredLane: 1,
        desiredMooseState: "idle",
        shouldCharge: false,
        shouldLeapObstacle: false,
        shouldSwimOrWade: ctx.surface.isAquaticFooting,
        submergedForaging: false,
        vocalIntent: "none",
        arousalDelta: -0.25 * ctx.deltaSec
      };
    }

    const { desiredLane, shouldLeapObstacle } = computeSharedObstacleSteer(ctx, this.leapAgility, 0.9);
    const aquaticDrive = evaluateAquaticThermoregulationDrive(
      ctx.habitat,
      ctx.bodyHeatLoad,
      this.aquaticAffinity
    );

    if (aquaticDrive.shouldSeekWater && Math.abs(ctx.opp.z - ctx.playerZ) > 22) {
      return {
        desiredSpeed: this.baseTrotSpeed * 0.45 * ctx.surface.strideDamping,
        desiredLane: ctx.opp.lane === 0 ? 1 : desiredLane,
        desiredMooseState: "idle",
        shouldCharge: false,
        shouldLeapObstacle: false,
        shouldSwimOrWade: true,
        submergedForaging: aquaticDrive.submergedForagingActive,
        vocalIntent: ctx.surface.isAquaticFooting ? "splash" : "none",
        arousalDelta: -0.18 * ctx.deltaSec,
        narrativeHint: `Angelica steps calmly into the ${ctx.habitat.aquaticBodyType} to cool off.`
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
      vocalIntent: Math.abs(ctx.opp.z - ctx.playerZ) < 35 ? "moo" : "none",
      arousalDelta: -0.12 * ctx.deltaSec
    };
  }
};

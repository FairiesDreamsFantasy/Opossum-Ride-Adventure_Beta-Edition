/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Master Scientific Moose AI Controller (`MooseAIEngine`).
 * Integrates:
 * - Individual Moose Ethology profiles (Angelica, Balthazar, Darrell, Ethan, Omarosa, Payton, Rebecca, Susanna-Belili) & WildMooseAI
 * - SpatialPhysicsWasmEngine (coulomb_decel, allometric_stride_hz, boids_sep_inv_sq)
 * - Gaussian Hotspot Risk (`calculateHotspotRisk`) & Trajectory Prediction (`projectTrajectory`)
 * - Thermodynamic habitat assessment (`Moose-Free_Desert` + aquatic cooling/submerged foraging/horse-fly evasion)
 * - Lateral surface-type physics & hoofstep acoustics (`resolveMooseLateralSurface`)
 */

import { Opponent, ObstacleItem } from "../../../../../../../types";
import { SpatialPhysicsWasmEngine } from "../../../../../../Engine/Science/WebAssembly/SpatialPhysicsWasm";
import { computeArenaSabineRT60Wasm } from "../../../../../../../Arena/CanonicalArenaRegistry";
import { calculateHotspotRisk } from "../../../Hotspots";
import { projectTrajectory } from "../../../Predictors";
import {
  evaluateMooseHabitatThermodynamics,
  evaluateAquaticThermoregulationDrive
} from "../Thermodynamics";
import {
  resolveMooseLateralSurface,
  MooseSurfaceAcoustic
} from "../Surface_Acoustics";
import { resolveIndividualMooseAI, MooseVocalIntent } from "../Individuals";

export interface MooseAITickResult {
  readonly shouldEmitHoofstep: boolean;
  readonly surfaceAcoustics: MooseSurfaceAcoustic;
  readonly lateralOffsetMeters: number;
  readonly distanceToPlayer: number;
  readonly gaitMode: "idle" | "wade" | "trot" | "charge";
  readonly vocalIntent: MooseVocalIntent;
  readonly shouldEmitVocal: boolean;
  readonly isSwimmingOrWading: boolean;
  readonly isSubmergedForaging: boolean;
  readonly narrativeHint?: string;
}

const GRAVITY_MS2 = 9.80665;
const LANE_WIDTH_METERS = 4.0;

/**
 * Computes Sabine reverberation amplification factor [0..1] from canonical arena acoustics.
 */
function computeEchoReverbFactor(placeId: string): number {
  const rt60 = computeArenaSabineRT60Wasm(placeId);
  // Open grasslands RT60 ~ 0.8s -> low echo; caves/mines RT60 > 3.5s -> strong echo amplification
  return Math.max(0, Math.min(1, (rt60 - 1.0) / 3.2));
}

/**
 * Safely clamps numeric values to prevent NaN/Infinity propagation in live simulation.
 */
function safeNum(val: number, fallback: number): number {
  return Number.isFinite(val) ? val : fallback;
}

export class MooseAIEngine {
  public static readonly systemName = "Scientific Moose Biomechanics & Ethology AI Engine";

  /**
   * Executes one continuous 60-FPS scientific AI & biomechanical physics tick for a single moose opponent.
   */
  public static updateOpponentMooseAI(
    opp: Opponent,
    allOpponents: Opponent[],
    obstacles: ObstacleItem[],
    playerZ: number,
    playerLane: number,
    playerVisualLaneX: number,
    playerSpeed: number,
    selectedOpossumId: string,
    placeId: string,
    levelId: number,
    deltaSec: number,
    levelName?: string
  ): MooseAITickResult {
    const dt = Math.max(0.001, Math.min(0.1, safeNum(deltaSec, 0.016)));
    const kernel = SpatialPhysicsWasmEngine.getKernel();

    // Ensure stateful biomechanical fields are initialized cleanly (zero undefined crashes)
    const ext = opp as Opponent & {
      mooseTimer?: number;
      mooseLocalY?: number;
      mooseLeapTimer?: number;
      mooseLeapDuration?: number;
      mooseVisualLane?: number;
      mooseArousal?: number;
      mooseStamina?: number;
      mooseBodyHeat?: number;
      mooseVocalCooldown?: number;
      mooseAquaticNarrativeSpoken?: boolean;
      mooseSurface?: MooseSurfaceAcoustic;
    };

    if (ext.mooseTimer === undefined) ext.mooseTimer = 0;
    if (ext.mooseLocalY === undefined) ext.mooseLocalY = 0;
    if (ext.mooseVisualLane === undefined) ext.mooseVisualLane = opp.lane;
    if (ext.mooseArousal === undefined) ext.mooseArousal = opp.isCharging ? 0.78 : 0.25;
    if (ext.mooseStamina === undefined) ext.mooseStamina = 1.0;
    if (ext.mooseBodyHeat === undefined) ext.mooseBodyHeat = 0.25;
    if (ext.mooseVocalCooldown === undefined) ext.mooseVocalCooldown = 1.5 + (opp.id % 4) * 0.75;
    if (opp.lastHoofstepZ === undefined) opp.lastHoofstepZ = opp.z;

    ext.mooseTimer += dt;

    // 1. Resolve habitat thermodynamics, lateral surface physics, and individual moose profile
    const habitat = evaluateMooseHabitatThermodynamics(placeId, levelName);
    const lateralDeltaFromLane = ext.mooseVisualLane - opp.lane;
    const surface = resolveMooseLateralSurface(placeId, opp.lane, lateralDeltaFromLane, levelName);
    ext.mooseSurface = surface.surface;

    const profile = resolveIndividualMooseAI(
      opp.mooseName,
      opp.mooseType,
      opp.isWildMoose,
      opp.wildWhiteVariantId,
      opp.wildMooseCohort
    );
    const distanceToPlayer = Math.abs(opp.z - playerZ);
    const mooseWorldX = ext.mooseVisualLane * LANE_WIDTH_METERS;
    const lateralOffsetMeters = mooseWorldX - playerVisualLaneX;

    // Smashed or crashed moose: apply real Coulomb ground deceleration and halt
    if (opp.mooseState === "smashed" || opp.mooseState === "crashed") {
      opp.speed = Math.abs(kernel.coulomb_decel(surface.kineticFrictionMu, GRAVITY_MS2, dt, opp.speed));
      if (opp.speed < 0.05) opp.speed = 0;
      ext.mooseLocalY = 0;
      return {
        shouldEmitHoofstep: false,
        surfaceAcoustics: surface.surface,
        lateralOffsetMeters,
        distanceToPlayer,
        gaitMode: "idle",
        vocalIntent: "none",
        shouldEmitVocal: false,
        isSwimmingOrWading: false,
        isSubmergedForaging: false
      };
    }

    // 2. Gaussian hotspot risk + Sabine acoustic echo factor
    const hotspotRisk = calculateHotspotRisk(distanceToPlayer, 65);
    const echoReverbFactor = computeEchoReverbFactor(placeId);

    // 3. Boids inverse-square herd separation (prevents moose stacking on the same coordinates)
    let herdForceX = 0;
    const separationRadiusSq = 64.0; // 8 meters
    for (let i = 0; i < allOpponents.length; i++) {
      const other = allOpponents[i];
      if (other.id === opp.id || other.mooseState === "smashed") continue;
      const dz = opp.z - other.z;
      const dx = (opp.lane - other.lane) * LANE_WIDTH_METERS;
      const distSq = dx * dx + dz * dz;
      if (distSq > 0.0001 && distSq < separationRadiusSq) {
        const push = kernel.boids_sep_inv_sq(dx === 0 ? (opp.id > other.id ? 1.0 : -1.0) : dx, distSq, separationRadiusSq);
        herdForceX += push;
      }
    }

    // 4. Predictive obstacle look-ahead via trajectory predictor
    const forwardSign = opp.isCharging ? -1 : 1;
    const closingSpeed = opp.isCharging ? opp.speed : opp.speed * 0.35;
    let obstacleAhead: ObstacleItem | null = null;
    let timeToObstacleSec: number | null = null;

    for (let i = 0; i < obstacles.length; i++) {
      const obs = obstacles[i];
      if (obs.lane !== opp.lane || obs.z <= -100) continue;
      const dzAhead = forwardSign < 0 ? opp.z - obs.z : obs.z - opp.z;
      if (dzAhead > 0.5 && dzAhead < 28) {
        // Project closing distance in 1D along travel direction using Predictors.projectTrajectory
        const pred = projectTrajectory(0, closingSpeed, dzAhead, 0);
        if (Number.isFinite(pred.timeToCollision) && (timeToObstacleSec === null || pred.timeToCollision < timeToObstacleSec)) {
          obstacleAhead = obs;
          timeToObstacleSec = pred.timeToCollision;
        }
      }
    }

    // 5. Evaluate this individual moose's authentic ethology utility decision
    const decision = profile.evaluateUtility({
      opp,
      deltaSec: dt,
      playerZ,
      playerLane,
      playerSpeed,
      selectedOpossumId,
      placeId,
      levelId,
      habitat,
      surface,
      hotspotRisk,
      echoReverbFactor,
      obstacleAhead,
      timeToObstacleSec,
      nearestHerdForceX: herdForceX,
      bodyHeatLoad: ext.mooseBodyHeat,
      stamina: ext.mooseStamina,
      arousal: ext.mooseArousal
    });

    // 6. Update continuous physiological state (arousal, stamina, metabolic heat, aquatic cooling)
    ext.mooseArousal = Math.max(0, Math.min(1, safeNum(ext.mooseArousal + decision.arousalDelta, 0.25)));

    const staminaDrain = decision.shouldCharge ? (0.14 / profile.staminaCapacity) : -0.11;
    ext.mooseStamina = Math.max(0, Math.min(1, safeNum(ext.mooseStamina - staminaDrain * dt, 0.8)));

    const aquaticDrive = evaluateAquaticThermoregulationDrive(habitat, ext.mooseBodyHeat, profile.aquaticAffinity);
    const heatGeneration = (opp.speed / Math.max(1, profile.maxChargeSpeed)) * 0.09 + habitat.thermalStressIndex * 0.04;
    const heatDissipation = decision.shouldSwimOrWade ? aquaticDrive.coolingRatePerSec : 0.045;
    ext.mooseBodyHeat = Math.max(0, Math.min(1, safeNum(ext.mooseBodyHeat + (heatGeneration - heatDissipation) * dt, 0.25)));

    // 7. Apply smooth lane steering (limited by surface friction traction)
    if (decision.desiredLane !== opp.lane) {
      opp.lane = Math.max(-1, Math.min(1, Math.round(decision.desiredLane)));
    }
    const laneSteerRate = (2.8 + profile.swerveSkill * 2.4) * Math.max(0.55, surface.kineticFrictionMu);
    const laneDiff = opp.lane - ext.mooseVisualLane;
    if (Math.abs(laneDiff) > 0.01) {
      ext.mooseVisualLane += Math.sign(laneDiff) * Math.min(Math.abs(laneDiff), laneSteerRate * dt);
    } else {
      ext.mooseVisualLane = opp.lane;
    }

    // 8. Biomechanical longitudinal acceleration & Coulomb surface braking
    opp.isCharging = decision.shouldCharge;
    opp.mooseState = decision.desiredMooseState;

    const maxAccel = (profile.mooseType === "Bull" ? 11.5 : 10.2) * Math.max(0.5, surface.kineticFrictionMu);
    const targetSpeed = Math.max(0, safeNum(decision.desiredSpeed, profile.baseTrotSpeed));

    if (opp.speed < targetSpeed) {
      opp.speed = Math.min(targetSpeed, opp.speed + maxAccel * dt);
    } else if (opp.speed > targetSpeed) {
      // Use real WASM Coulomb deceleration for braking on the current lateral surface!
      const decelVel = kernel.coulomb_decel(surface.kineticFrictionMu, GRAVITY_MS2, dt, opp.speed);
      opp.speed = Math.max(targetSpeed, Math.abs(decelVel));
    }

    // 9. Advance position along Z (respecting Angelica companion / circus semantics & charging direction)
    const prevZ = opp.z;
    if (opp.isAngelica) {
      if (opp.isCleaning || selectedOpossumId === "amara_qin") {
        opp.speed = 0;
        opp.lane = 1;
      } else {
        opp.z += opp.speed * 0.35 * dt;
      }
    } else if (opp.isCharging) {
      opp.z -= opp.speed * dt;
    } else {
      opp.z += opp.speed * 0.25 * dt;
    }

    // 10. Real parabolic vertical leap arc over obstacles (replaces instant +4m teleport!)
    if (decision.shouldLeapObstacle && (!ext.mooseLeapTimer || ext.mooseLeapTimer <= 0)) {
      ext.mooseLeapDuration = 0.72;
      ext.mooseLeapTimer = ext.mooseLeapDuration;
    }

    const strideHz = kernel.allometric_stride_hz(profile.shoulderHeightM, Math.max(0.5, opp.speed));
    if (ext.mooseLeapTimer && ext.mooseLeapTimer > 0 && ext.mooseLeapDuration) {
      ext.mooseLeapTimer = Math.max(0, ext.mooseLeapTimer - dt);
      const normT = 1 - ext.mooseLeapTimer / ext.mooseLeapDuration;
      // Parabolic jump arc y = -4 * H * t * (1 - t) in canvas screen-up negative-Y coordinates
      ext.mooseLocalY = -58 * 4 * normT * (1 - normT);
    } else if (opp.speed <= 0.1) {
      ext.mooseLocalY = Math.sin(ext.mooseTimer * 2.1) * 1.8;
    } else if (decision.shouldSwimOrWade && surface.isAquaticFooting) {
      // Buoyant swimming / wading bob in lake/river/ocean
      ext.mooseLocalY = Math.sin(ext.mooseTimer * 3.2) * 3.2 + 4.5;
    } else {
      ext.mooseLocalY = Math.sin(ext.mooseTimer * strideHz * Math.PI * 2) * Math.min(4.5, opp.speed * 0.22);
    }

    // 11. Allometric hoofbeat spacing & lateral surface-coupled footfall trigger
    const movedDist = Math.abs(opp.z - prevZ);
    const deltaHoofZ = Math.abs(opp.z - (opp.lastHoofstepZ ?? opp.z));
    // Stride length = velocity / stride_frequency (clamped cleanly to natural 1.3m..3.4m moose stride)
    const naturalStrideM = Math.max(1.3, Math.min(3.4, (Math.max(1.5, opp.speed) / Math.max(0.8, strideHz)) * 0.55));
    const thresholdStride = naturalStrideM + safeNum(opp.hoofStrideVariance ?? 0, 0);

    let shouldEmitHoofstep = false;
    if (distanceToPlayer < 120 && movedDist > 0.001 && deltaHoofZ >= thresholdStride && (!ext.mooseLeapTimer || ext.mooseLeapTimer <= 0)) {
      opp.lastHoofstepZ = opp.z;
      // Micro-variance keeps multi-moose herds sounding organic
      opp.hoofStrideVariance = ((Math.sin(ext.mooseTimer * 17.3 + opp.id) * 0.16));
      shouldEmitHoofstep = true;
    }

    // 12. Vocalization cadence management
    ext.mooseVocalCooldown -= dt;
    let shouldEmitVocal = false;
    if (distanceToPlayer < 115 && decision.vocalIntent !== "none" && ext.mooseVocalCooldown <= 0) {
      shouldEmitVocal = true;
      ext.mooseVocalCooldown = decision.shouldCharge ? 2.4 : 4.2;
    }

    let narrativeHint = decision.narrativeHint;
    if (narrativeHint && ext.mooseAquaticNarrativeSpoken) {
      narrativeHint = undefined;
    } else if (narrativeHint && distanceToPlayer < 90) {
      ext.mooseAquaticNarrativeSpoken = true;
    }

    const gaitMode: MooseAITickResult["gaitMode"] =
      opp.speed <= 0.15
        ? "idle"
        : decision.shouldSwimOrWade && surface.isAquaticFooting
          ? "wade"
          : opp.isCharging
            ? "charge"
            : "trot";

    return {
      shouldEmitHoofstep,
      surfaceAcoustics: surface.surface,
      lateralOffsetMeters,
      distanceToPlayer,
      gaitMode,
      vocalIntent: decision.vocalIntent,
      shouldEmitVocal,
      isSwimmingOrWading: decision.shouldSwimOrWade && surface.isAquaticFooting,
      isSubmergedForaging: decision.submergedForaging,
      narrativeHint
    };
  }
}

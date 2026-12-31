/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MonkeyBehaviorEngine, MonkeyBehaviorState, MonkeyBehaviorConfig } from "../Behaviors";
import { MonkeyAcrobaticsEngine } from "../Acrobatics";
import { MonkeyNavigator, MonkeyNavBounds } from "../Navigation";
import { AnimalItem, Opponent } from "../../../../../../../types";

export type MonkeyBiome =
  | "desert_arid"
  | "temperate_forest"
  | "alpine_mountain"
  | "subterranean_cave"
  | "crop_field"
  | "orchard_grove"
  | "wetland_shore"
  | "open_plains";

export function classifyMonkeyBiome(placeId: string, levelName?: string): MonkeyBiome {
  const combined = `${placeId || ""} ${levelName || ""}`.toLowerCase();
  if (
    combined.includes("desert") ||
    combined.includes("sahara") ||
    combined.includes("dune") ||
    combined.includes("arid") ||
    combined.includes("erg") ||
    combined.includes("mesa") ||
    combined.includes("savannah_heat") ||
    combined.includes("scorching")
  ) {
    return "desert_arid";
  }
  if (combined.includes("cave") || combined.includes("mine") || combined.includes("quarry")) {
    return "subterranean_cave";
  }
  if (combined.includes("mountain") || combined.includes("alpine")) {
    return "alpine_mountain";
  }
  if (combined.includes("lake") || combined.includes("river") || combined.includes("shore") || combined.includes("wetland") || combined.includes("marsh")) {
    return "wetland_shore";
  }
  if (combined.includes("crop_field") || combined.includes("vegetable_field") || combined.includes("field") || combined.includes("farm")) {
    return "crop_field";
  }
  if (combined.includes("orchard") || combined.includes("grove")) {
    return "orchard_grove";
  }
  if (combined.includes("forest") || combined.includes("redwood") || combined.includes("jungle")) {
    return "temperate_forest";
  }
  return "open_plains";
}

export interface IndividualMonkeyAIProfile {
  readonly id: string;
  readonly name: string;
  readonly gender: "Male" | "Female";
  readonly preferredBiome: MonkeyBiome;
  readonly agility: number;
  readonly boldness: number;
  readonly speedMs: number;
  evaluateMounted(opp: Opponent, playerZ: number, biome: MonkeyBiome, dt: number): {
    desiredBehavior: NonNullable<Opponent["monkeyBehavior"]>;
    triggerChatter: boolean;
  };
  evaluateLoose(monkey: AnimalItem, playerZ: number, biome: MonkeyBiome, dt: number): {
    desiredState: string;
    speedDeltaZ: number;
    hopOffset: number;
    triggerChatter: boolean;
  };
}

function createMonkeyProfile(
  id: string,
  name: string,
  gender: "Male" | "Female",
  preferredBiome: MonkeyBiome,
  agility: number,
  boldness: number,
  speedMs: number
): IndividualMonkeyAIProfile {
  return {
    id,
    name,
    gender,
    preferredBiome,
    agility,
    boldness,
    speedMs,
    evaluateMounted(opp, playerZ, biome, dt) {
      const dist = Math.abs(opp.z - playerZ);
      const biomeBonus = biome === preferredBiome ? 0.12 : 0;
      const effectiveBold = boldness + biomeBonus;
      let desiredBehavior: NonNullable<Opponent["monkeyBehavior"]> = "riding_normally";
      if (!opp.isRiddenByMonkey) {
        desiredBehavior = "riding_normally";
      } else if (opp.mooseState === "smashed" || opp.mooseState === "crashed") {
        desiredBehavior = "falling";
      } else if (dist < 16 && effectiveBold > 0.6) {
        desiredBehavior = "teasing";
      } else if (dist < 32 && opp.isCharging) {
        desiredBehavior = "chasing";
      } else if (dist < 48 && agility > 0.72 && Math.sin(opp.z * 0.15 + dt) > 0.75) {
        desiredBehavior = "jumping";
      }
      return {
        desiredBehavior,
        triggerChatter: dist < 42 && Math.abs(Math.sin(opp.z * 0.31)) > 0.94
      };
    },
    evaluateLoose(monkey, playerZ, biome, dt) {
      const dist = Math.abs(monkey.z - playerZ);
      const dir = monkey.patrolDirection ?? (monkey.id % 2 === 0 ? 1 : -1);
      const pace = biome === "desert_arid" ? speedMs * 1.12 : speedMs;
      const isEvading = dist < 20 && boldness < 0.62;
      const moveSign = isEvading ? (monkey.z >= playerZ ? 1 : -1) : dir;
      const phase = (monkey.gaitPhase ?? 0) + dt * (isEvading ? 8.5 : 5.2) * agility;
      return {
        desiredState: isEvading ? "evading" : dist < 35 ? "alert" : biome === "desert_arid" ? "foraging_arid" : "roaming",
        speedDeltaZ: moveSign * pace * dt,
        hopOffset: Math.max(0, Math.sin(phase) * (isEvading ? 0.65 : 0.28)),
        triggerChatter: dist < 34 && Math.sin(phase) > 0.96
      };
    }
  };
}

export const INDIVIDUAL_MONKEY_AI_REGISTRY: Readonly<Record<string, IndividualMonkeyAIProfile>> = {
  "colt gray": createMonkeyProfile("colt_gray", "Colt Gray", "Male", "temperate_forest", 0.78, 0.72, 4.4),
  "jared andrews": createMonkeyProfile("jared_andrews", "Jared Andrews", "Male", "crop_field", 0.74, 0.68, 4.2),
  "kendra curtis": createMonkeyProfile("kendra_curtis", "Kendra Curtis", "Female", "alpine_mountain", 0.84, 0.79, 4.6),
  "desert forager": createMonkeyProfile("desert_forager", "Desert Forager", "Female", "desert_arid", 0.82, 0.52, 4.8),
  "desert sentinel": createMonkeyProfile("desert_sentinel", "Desert Sentinel", "Male", "desert_arid", 0.79, 0.76, 5.1)
};

export function resolveIndividualMonkeyAI(
  name: string | undefined,
  gender: "Male" | "Female" = "Male",
  biome: MonkeyBiome = "temperate_forest"
): IndividualMonkeyAIProfile {
  const key = (name || "").trim().toLowerCase();
  if (key && INDIVIDUAL_MONKEY_AI_REGISTRY[key]) {
    return INDIVIDUAL_MONKEY_AI_REGISTRY[key];
  }
  if (biome === "desert_arid") {
    return gender === "Female"
      ? INDIVIDUAL_MONKEY_AI_REGISTRY["desert forager"]
      : INDIVIDUAL_MONKEY_AI_REGISTRY["desert sentinel"];
  }
  return gender === "Female"
    ? INDIVIDUAL_MONKEY_AI_REGISTRY["kendra curtis"]
    : INDIVIDUAL_MONKEY_AI_REGISTRY["colt gray"];
}

export class MonkeyAIController {
  public static Behaviors = MonkeyBehaviorEngine;
  public static Acrobatics = MonkeyAcrobaticsEngine;
  public static Navigation = MonkeyNavigator;

  /**
   * Scientific tick loop for in-game monkey instances
   */
  public static updateMonkeyAI(
    monkey: {
      x: number;
      y: number;
      z: number;
      baseSpeed: number;
      direction: 1 | -1;
      behaviorState: MonkeyBehaviorState;
      stateElapsedMs: number;
    },
    player: { x: number; y: number; z: number },
    bounds: MonkeyNavBounds,
    deltaSec: number,
    seed: number
  ) {
    const distToPlayer = Math.sqrt(
      Math.pow(player.x - monkey.x, 2) + Math.pow(player.y - monkey.y, 2) + Math.pow(player.z - monkey.z, 2)
    );

    const { nextState, triggerChatter } = MonkeyBehaviorEngine.evaluateBehaviorState(
      monkey.behaviorState,
      distToPlayer,
      monkey.stateElapsedMs,
      seed
    );

    if (nextState !== monkey.behaviorState) {
      monkey.behaviorState = nextState;
      monkey.stateElapsedMs = 0;
    } else {
      monkey.stateElapsedMs += deltaSec * 1000;
    }

    const { nextX, nextY, nextZ, nextDirection } = MonkeyNavigator.computeNextPosition(
      monkey.x, monkey.y, monkey.z, monkey.baseSpeed, monkey.direction,
      monkey.behaviorState, bounds, deltaSec
    );

    monkey.x = nextX;
    monkey.y = nextY;
    monkey.z = nextZ;
    monkey.direction = nextDirection;

    return {
      monkey,
      triggerChatter
    };
  }

  public static updateMountedMonkeyAI(
    opp: Opponent,
    playerZ: number,
    placeId: string,
    deltaSec: number,
    levelName?: string
  ): {
    biome: MonkeyBiome;
    behavior: NonNullable<Opponent["monkeyBehavior"]>;
    triggerChatter: boolean;
  } {
    const dt = Math.max(0.001, Math.min(0.1, Number.isFinite(deltaSec) ? deltaSec : 0.016));
    const biome = classifyMonkeyBiome(placeId, levelName);
    const profile = resolveIndividualMonkeyAI(opp.monkeyName, opp.monkeyGender, biome);
    const res = profile.evaluateMounted(opp, playerZ, biome, dt);
    opp.monkeyBehavior = res.desiredBehavior;
    return {
      biome,
      behavior: res.desiredBehavior,
      triggerChatter: res.triggerChatter
    };
  }

  public static updateLooseMonkeyAI(
    monkey: AnimalItem,
    _allAnimals: AnimalItem[],
    playerZ: number,
    _playerLane: number,
    _playerVisualX: number,
    placeId: string,
    targetDistance: number,
    deltaSec: number,
    levelName?: string
  ): {
    biome: MonkeyBiome;
    state: string;
    triggerChatter: boolean;
  } {
    const dt = Math.max(0.001, Math.min(0.1, Number.isFinite(deltaSec) ? deltaSec : 0.016));
    const biome = classifyMonkeyBiome(placeId, levelName);
    const gender: "Male" | "Female" = monkey.state?.includes("female") || monkey.name === "Desert Forager" ? "Female" : "Male";
    const profile = resolveIndividualMonkeyAI(monkey.name, gender, biome);

    const evalRes = profile.evaluateLoose(monkey, playerZ, biome, dt);
    const maxZ = Math.max(100, Number.isFinite(targetDistance) ? targetDistance - 20 : 880);
    const nextZ = monkey.z + evalRes.speedDeltaZ;

    if (nextZ < 20) {
      monkey.z = 20;
      monkey.patrolDirection = 1;
    } else if (nextZ > maxZ) {
      monkey.z = maxZ;
      monkey.patrolDirection = -1;
    } else {
      monkey.z = Number.isFinite(nextZ) ? nextZ : monkey.z;
    }

    monkey.gaitPhase = (monkey.gaitPhase ?? 0) + dt * 5.2;
    monkey.heightOffset = Number.isFinite(evalRes.hopOffset) ? evalRes.hopOffset : 0;
    monkey.state = evalRes.desiredState;

    return {
      biome,
      state: evalRes.desiredState,
      triggerChatter: evalRes.triggerChatter
    };
  }
}

export type { MonkeyBehaviorConfig };

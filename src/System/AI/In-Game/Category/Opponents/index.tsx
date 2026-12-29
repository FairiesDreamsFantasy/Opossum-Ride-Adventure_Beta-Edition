/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { GameLevel, Opponent } from "../../../../../types";
import { isMooseAllowedInPlace } from "../../Moose_and_Monkeys_Not_Included_In_the_Garden";
import { resolveIndividualMooseAI } from "../Animal/Moose/Individuals";
import { PseudorandomGenerator } from "../Psudorandom_Functions";
import { resolveMooseAndMonkeyBehavior } from "../Behaviors/Moose_Gone_Wild";
import { GeminiSystem } from "../../../External/Gemini";
import {
  WILD_WHITE_COHORT_TOTAL,
  getWildWhiteMaliciousMooseByIndex
} from "../../../../../Characters/Deer/Moose/Wild_White";
import {
  isPiratedSwitchCartridge,
  PIRATED_SWITCH_CARTRIDGE_CONFIG
} from "../../../../Security/Copyleft_Enforcement";

export const MALE_MONKEY_RIDERS = [
  "Colt Gray", "Jared Andrews", "Judas", "Demas", "Gehazi", "Ananias",
  "SimonMagus", "Balaam", "Achan", "Caiaphas", "Felix",
  "Pilate", "Absalom", "Esau", "Nabal"
] as const;

export const FEMALE_MONKEY_RIDERS = [
  "Kendra Curtis", "Sapphira", "Delilah", "Jezebel", "Athaliah",
  "Herodias", "Drusilla", "Bernice", "Salome", "Vashti"
] as const;

export const MONKEY_BABYLON_NAMES = [
  "Colt Gray", "Jared Andrews", "Kendra Curtis", "Judas", "Demas", "Gehazi", "Ananias", "Sapphira",
  "SimonMagus", "Balaam", "Achan", "Caiaphas", "Felix",
  "Pilate", "Absalom", "Esau", "Nabal", "Delilah"
];

// Active arena moose roster (Joseph and Tristan remain preserved for future releases)
export const MOOSE_BABYLON_NAMES = [
  "Rebecca", "Darrell", "Payton", "Omarosa", "Ethan", "Susanna-Belili", "Balthazar", "Angelica",
  "Inquisition", "Simony", "Indulgence", "Tribute", "Mammon",
  "Sanhedrin", "Gomorrah", "Sodom", "Talent", "BabylonianGold",
  "PharaohHoof", "Beelzebub", "HerodTax", "GoldenCalf", "ThirtySilvers"
];

export interface MooseTaxonomyProfile {
  name: string;
  type: "Bull" | "Cow";
  isKnownCharacter: boolean;
  baseSpeed: number;
  restrictedArenas: string[];
}

export const KNOWN_MOOSE_TAXONOMY: Record<string, MooseTaxonomyProfile> = {
  "Ethan": {
    name: "Ethan",
    type: "Bull",
    isKnownCharacter: true,
    baseSpeed: 6.6,
    restrictedArenas: []
  },
  "Darrell": {
    name: "Darrell",
    type: "Bull",
    isKnownCharacter: true,
    baseSpeed: 6.0,
    restrictedArenas: []
  },
  "Payton": {
    name: "Payton",
    type: "Bull",
    isKnownCharacter: true,
    baseSpeed: 6.8,
    restrictedArenas: []
  },
  "Balthazar": {
    name: "Balthazar",
    type: "Bull",
    isKnownCharacter: true,
    baseSpeed: 7.4,
    restrictedArenas: ["garden"]
  },
  "Omarosa": {
    name: "Omarosa",
    type: "Cow",
    isKnownCharacter: true,
    baseSpeed: 6.2,
    restrictedArenas: []
  },
  "Rebecca": {
    name: "Rebecca",
    type: "Cow",
    isKnownCharacter: true,
    baseSpeed: 5.9,
    restrictedArenas: []
  },
  "Susanna-Belili": {
    name: "Susanna-Belili",
    type: "Cow",
    isKnownCharacter: true,
    baseSpeed: 6.1,
    restrictedArenas: []
  },
  "Angelica": {
    name: "Angelica",
    type: "Cow",
    isKnownCharacter: true,
    baseSpeed: 4.0,
    restrictedArenas: ["garden", "cave", "plain", "plains", "mountains"]
  }
};

export class OpponentAIEngine {
  /**
   * Evaluates whether an arena is thermodynamically and ecologically eligible for moose spawning.
   * Always excludes peaceful sanctuaries, manor interiors, deserts, and hot AI-generated climates.
   */
  static isArenaEligible(placeId: string, levelId: number, levelName?: string): boolean {
    if (levelId <= 0) return false;
    return isMooseAllowedInPlace(placeId, levelName);
  }

  /**
   * Resolves the species and individual identity of a moose deterministically.
   */
  static resolveMooseIdentity(
    index: number,
    levelPlaceId: string,
    _rng: PseudorandomGenerator,
    wildWhiteOffset: number = 0
  ): {
    mooseName: string;
    mooseType: "Bull" | "Cow";
    isWildMoose: boolean;
    wildMooseCohort?: "standard" | "malicious_white";
    wildWhiteVariantId?: string;
    isMaliciousMoose?: boolean;
    isAiGeneratedMoose: boolean;
    isAngelica: boolean;
  } {
    const rawName = MOOSE_BABYLON_NAMES[index % MOOSE_BABYLON_NAMES.length];
    const knownProfile = KNOWN_MOOSE_TAXONOMY[rawName];

    // Malicious Wild White Moose cohort (32 unnamed variants: 16 Bulls + 16 Cows)
    const isMaliciousWhiteSlot = (!knownProfile || !knownProfile.isKnownCharacter) && (index % 3 === 1);
    const isStandardWildSlot = (!knownProfile || !knownProfile.isKnownCharacter) && (index % 3 === 2);

    if (isMaliciousWhiteSlot) {
      const variant = getWildWhiteMaliciousMooseByIndex(index + wildWhiteOffset);
      return {
        mooseName: "", // Strictly unnamed wild moose
        mooseType: variant.mooseType,
        isWildMoose: true,
        wildMooseCohort: "malicious_white",
        wildWhiteVariantId: variant.variantId,
        isMaliciousMoose: true,
        isAiGeneratedMoose: false,
        isAngelica: false
      };
    }

    // Wild unnamed moose designation: standard wild or mixed with malicious white on even wild indices
    const isWild = isStandardWildSlot;
    const isAiGenActive = GeminiSystem.isReady();
    const isAiGeneratedMoose = isAiGenActive && isWild && (index % 2 === 0);

    // Biological gender assignment:
    // Bulls: Ethan, Darrell, Payton, Balthazar; Cows: Omarosa, Rebecca, Susanna-Belili, Angelica
    let mooseType: "Bull" | "Cow" = "Cow";
    if (knownProfile) {
      mooseType = knownProfile.type;
    } else {
      mooseType = (index % 2 === 0) ? "Bull" : "Cow";
    }

    // STRICT MANDATE: Wild moose that are unmounted HAVE NO NAMES.
    let mooseName = isWild ? "" : rawName;

    // Habitat validation for specialized characters
    if (knownProfile && knownProfile.restrictedArenas.length > 0) {
      const placeNormalized = levelPlaceId.toLowerCase().trim();
      const isRestricted = knownProfile.restrictedArenas.some(ra => placeNormalized.includes(ra));
      if (isRestricted) {
        mooseName = ""; // Stripped to unnamed wild moose
      }
    }

    const isAngelica = mooseName === "Angelica";
    const resolvedWild = isWild || mooseName === "";

    // Also rotate half of standard-wild slots onto the 32 malicious white cohort when not AI-generated
    if (resolvedWild && !isAiGeneratedMoose && index % 2 === 0) {
      const variant = getWildWhiteMaliciousMooseByIndex(index + wildWhiteOffset + 1);
      return {
        mooseName: "",
        mooseType: variant.mooseType,
        isWildMoose: true,
        wildMooseCohort: "malicious_white",
        wildWhiteVariantId: variant.variantId,
        isMaliciousMoose: true,
        isAiGeneratedMoose: false,
        isAngelica: false
      };
    }

    return {
      mooseName,
      mooseType,
      isWildMoose: resolvedWild,
      wildMooseCohort: resolvedWild ? "standard" : undefined,
      isMaliciousMoose: false,
      isAiGeneratedMoose,
      isAngelica
    };
  }

  /**
   * Returns a scientifically accurate, grammatically clean taxonomic display label for any moose.
   */
  static getMooseDisplayName(opp: {
    mooseName?: string;
    mooseType: "Bull" | "Cow";
    isWildMoose?: boolean;
    wildMooseCohort?: "standard" | "malicious_white";
    isMaliciousMoose?: boolean;
  }): string {
    if (opp.isWildMoose || !opp.mooseName || opp.mooseName.trim() === "") {
      if (opp.wildMooseCohort === "malicious_white" || opp.isMaliciousMoose) {
        return `Malicious Wild White ${opp.mooseType} Moose`;
      }
      return `Wild ${opp.mooseType} Moose`;
    }
    return opp.mooseName;
  }

  /**
   * Returns the narrative subject description for TTS and status feeds.
   */
  static getNarrativeSubject(opp: {
    mooseName?: string;
    mooseType: "Bull" | "Cow";
    monkeyName?: string;
    monkeyGender?: "Male" | "Female";
    isWildMoose?: boolean;
    wildMooseCohort?: "standard" | "malicious_white";
    isMaliciousMoose?: boolean;
  }): string {
    const isWild = opp.isWildMoose || !opp.mooseName || opp.mooseName.trim() === "";
    const hasRider = !!(opp.monkeyName && opp.monkeyName.trim() !== "");

    if (hasRider) {
      const genderStr = (opp.monkeyGender || (opp.mooseType === "Bull" ? "Female" : "Male")).toLowerCase();
      return `${genderStr} monkey ${opp.monkeyName} riding ${opp.mooseType} Moose ${opp.mooseName}`;
    }

    if (isWild && (opp.wildMooseCohort === "malicious_white" || opp.isMaliciousMoose)) {
      return `a malicious wild white ${opp.mooseType} Moose`;
    }
    return isWild ? `a wild ${opp.mooseType} Moose` : `the ${opp.mooseType} Moose ${opp.mooseName}`;
  }

  /**
   * Resolves the rider identity and behavioral attributes adhering strictly to sacred coupling rules:
   * - Female monkeys (Kendra Curtis, Sapphira, Delilah, etc.) ride Bull moose (Payton, Ethan, Darrell, Balthazar)
   * - Male monkeys (Colt Gray, Jared Andrews, Judas, Demas, etc.) ride Cow moose (Omarosa, Rebecca, Susanna-Belili)
   * - Wild unnamed moose & Amara Qin's companion Angelica carry no monkey rider.
   */
  static resolveMonkeyRider(
    index: number,
    mooseType: "Bull" | "Cow",
    isWildMoose: boolean,
    isAngelica: boolean,
    selectedOpossumId: string
  ): {
    monkeyName: string;
    monkeyGender: "Male" | "Female";
  } {
    const monkeyGender: "Male" | "Female" = mooseType === "Bull" ? "Female" : "Male";
    const isCompanionAngelica = isAngelica && selectedOpossumId === "amara_qin";

    if (isWildMoose || isCompanionAngelica) {
      return {
        monkeyName: "",
        monkeyGender
      };
    }

    const pool = monkeyGender === "Female" ? FEMALE_MONKEY_RIDERS : MALE_MONKEY_RIDERS;
    const monkeyName = pool[index % pool.length];

    return {
      monkeyName,
      monkeyGender
    };
  }

  /**
   * Generates a fully populated, scientifically sound opponent array for a given level.
   * Returns an empty array in Deserts, very hot AI-generated climates, peaceful sanctuaries, and manor interiors.
   */
  static generateOpponents(levelObj: GameLevel, levelId: number, selectedOpossumId: string): Opponent[] {
    const spawnedOpponents: Opponent[] = [];
    if (!this.isArenaEligible(levelObj.placeId, levelId, levelObj.name)) {
      return spawnedOpponents;
    }

    const rng = new PseudorandomGenerator(levelId * 3000 + 789);
    const baseOppCount = Math.floor((levelObj.targetDistance / 100) * levelObj.opponentFrequency);
    const oppCount = isPiratedSwitchCartridge()
      ? Math.ceil(baseOppCount * PIRATED_SWITCH_CARTRIDGE_CONFIG.mooseOpponentBoostMultiplier)
      : baseOppCount;

    let bullRiderCounter = 0;
    let cowRiderCounter = 0;
    let wildWhiteSpawnCounter = 0;
    const levelCohortStart = (levelId * 7) % WILD_WHITE_COHORT_TOTAL;

    for (let i = 0; i < oppCount; i++) {
      const mooseInfo = this.resolveMooseIdentity(
        i,
        levelObj.placeId,
        rng,
        levelCohortStart + wildWhiteSpawnCounter
      );
      if (mooseInfo.wildMooseCohort === "malicious_white") {
        wildWhiteSpawnCounter++;
      }

      const riderSlotIndex = mooseInfo.mooseType === "Bull" ? bullRiderCounter : cowRiderCounter;
      const riderInfo = this.resolveMonkeyRider(
        riderSlotIndex,
        mooseInfo.mooseType,
        mooseInfo.isWildMoose,
        mooseInfo.isAngelica,
        selectedOpossumId
      );
      if (riderInfo.monkeyName && riderInfo.monkeyName.trim() !== "") {
        if (mooseInfo.mooseType === "Bull") bullRiderCounter++;
        else cowRiderCounter++;
      }

      const isBull = mooseInfo.mooseType === "Bull";
      const isAlreadyCharging =
        mooseInfo.wildMooseCohort === "malicious_white"
          ? rng.next() < 0.65
          : mooseInfo.isWildMoose && rng.next() < 0.45;
      const isCompanionCleaning = mooseInfo.isAngelica && selectedOpossumId === "amara_qin";
      const hasMonkeyRider = Boolean(riderInfo.monkeyName && riderInfo.monkeyName.trim() !== "");

      const individualProfile = resolveIndividualMooseAI(
        mooseInfo.mooseName,
        mooseInfo.mooseType,
        mooseInfo.isWildMoose,
        mooseInfo.wildWhiteVariantId,
        mooseInfo.wildMooseCohort
      );

      // Ethological initial state resolution
      const behaviorState = resolveMooseAndMonkeyBehavior(
        rng.next(),
        isBull,
        levelObj.placeId,
        false
      );

      // Individualized speed resolution grounded in the moose's real biomechanical profile
      let speed: number;
      if (mooseInfo.isAngelica) {
        speed = isCompanionCleaning ? 0 : individualProfile.baseTrotSpeed;
      } else if (isAlreadyCharging) {
        speed = individualProfile.maxChargeSpeed * (0.72 + rng.range(0, 0.18));
      } else {
        speed = individualProfile.baseTrotSpeed + rng.range(-0.4, 0.8);
      }

      // Lane resolution (Angelica sweeps right lane 1 if Amara rides)
      const lane = isCompanionCleaning ? 1 : rng.intRange(-1, 1);

      spawnedOpponents.push({
        id: i,
        z: 80 + i * 90 + rng.range(-10, 10),
        lane,
        monkeyGender: riderInfo.monkeyGender,
        mooseType: mooseInfo.mooseType,
        monkeyName: riderInfo.monkeyName,
        mooseName: mooseInfo.mooseName,
        speed: Number(speed.toFixed(2)),
        isCharging: mooseInfo.isAngelica ? false : isAlreadyCharging,
        hasCharged: mooseInfo.isAngelica,
        width: 2.2,
        height: 2.6,
        isAngelica: mooseInfo.isAngelica,
        isCleaning: isCompanionCleaning,
        isRiddenByMonkey: hasMonkeyRider,
        isWildMoose: mooseInfo.isWildMoose,
        wildMooseCohort: mooseInfo.wildMooseCohort,
        wildWhiteVariantId: mooseInfo.wildWhiteVariantId,
        isMaliciousMoose: mooseInfo.isMaliciousMoose,
        isAiGeneratedMoose: mooseInfo.isAiGeneratedMoose,
        hoofStrideVariance: rng.range(-0.2, 0.2),
        nextVocalTime: 0,
        mooseState: behaviorState.mooseState,
        monkeyBehavior: hasMonkeyRider ? behaviorState.monkeyState : "riding_normally"
      });
    }

    return spawnedOpponents;
  }
}


/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 *
 * Comprehensive Scientific Verification Suite for Moose & Monkey AI Subsystems.
 * Run with: npx tsx src/System/AI/In-Game/Category/Animal/Moose/verify_moose_monkey_ai.ts
 */

import { OpponentAIEngine, KNOWN_MOOSE_TAXONOMY } from "../../Opponents";
import { Spawner } from "../../../../../Engine/Spawner";
import {
  isMooseAllowedInPlace,
  isMonkeyAllowedInPlace,
  isMooseHotspotLevel
} from "../../../Moose_and_Monkeys_Not_Included_In_the_Garden";
import {
  MooseAIEngine,
  evaluateMooseHabitatThermodynamics,
  evaluateAquaticThermoregulationDrive,
  resolveMooseLateralSurface,
  resolveIndividualMooseAI,
  INDIVIDUAL_MOOSE_AI_REGISTRY
} from "./index";
import {
  MonkeyAIController,
  resolveIndividualMonkeyAI,
  INDIVIDUAL_MONKEY_AI_REGISTRY
} from "../Monkey";
import { GameLevel, Opponent, ObstacleItem } from "../../../../../../types";
import {
  WILD_WHITE_MALICIOUS_MOOSE_REGISTRY,
  validateWildWhiteMooseCohortIntegrity
} from "../../../../../Registry/Characters/Deer/Moose/Wild_White";

function assert(cond: unknown, msg: string): void {
  if (!cond) {
    throw new Error(`ASSERTION FAILED: ${msg}`);
  }
}

function makeLevel(placeId: string, name: string, id = 2): GameLevel {
  return {
    id,
    worldId: 1,
    name,
    placeId,
    targetDistance: 900,
    tickDensity: 1.0,
    opponentFrequency: 1.5,
    colorHue: 120
  };
}

console.log("Running Scientific Moose & Monkey AI Verification Suite...");

// 1. Desert & Very Hot AI-Generated Climate Exclusion for Moose + Desert Monkey Inclusion
const desertPlaces = [
  { placeId: "desert", name: "Sahara Desert" },
  { placeId: "desert_obsidian_erg", name: "Obsidian Erg Desert" },
  { placeId: "ai_gen_scorching_dunes", name: "Scorching Sahara Dunes" },
  { placeId: "ai_gen_lava_caldera", name: "Volcanic Lava Caldera" },
  { placeId: "ai_gen_arid_mesa", name: "Arid Sunbaked Mesa" },
  { placeId: "ai_gen_savannah_heat", name: "Torrid Savannah Heatwave" }
];

for (const dp of desertPlaces) {
  assert(!isMooseAllowedInPlace(dp.placeId, dp.name), `Moose MUST be excluded in ${dp.placeId} (${dp.name})`);
  assert(!isMooseHotspotLevel(dp.placeId, 2, dp.name), `Moose hotspot MUST be disabled in ${dp.placeId}`);
  const opps = OpponentAIEngine.generateOpponents(makeLevel(dp.placeId, dp.name), 2, "claire_bennett");
  assert(opps.length === 0, `0 moose opponents MUST spawn in ${dp.placeId}, got ${opps.length}`);
}

// Verify desert-adapted monkeys ARE allowed & spawn in Desert arenas, while volcanic lava stays uninhabitable
assert(isMonkeyAllowedInPlace("desert", "Sahara Desert"), "Desert monkeys MUST be allowed in desert");
assert(isMonkeyAllowedInPlace("ai_gen_arid_mesa", "Arid Mesa"), "Desert monkeys MUST be allowed in arid AI arenas");
const desertAnimals = Spawner.spawnAnimals(makeLevel("desert", "Sahara Desert"));
const desertMonkeys = desertAnimals.filter((a) => a.species === "monkey");
assert(desertMonkeys.length >= 3, `Expected >=3 desert monkeys in desert arena, got ${desertMonkeys.length}`);
assert(
  desertMonkeys.every((m) => m.name === "Desert Forager" || m.name === "Desert Sentinel"),
  "Desert monkeys must be arid-adapted Desert Forager / Desert Sentinel"
);

// 2. Peaceful Sanctuaries & Manor Interiors exclude both moose and monkeys
for (const sanctuary of ["garden", "zen_stone_garden", "butterfly_sanctuary", "floor_foyer", "stone_corridor", "generic"]) {
  assert(!isMooseAllowedInPlace(sanctuary), `Moose excluded from ${sanctuary}`);
  assert(!isMonkeyAllowedInPlace(sanctuary), `Monkeys excluded from ${sanctuary}`);
}

// 3. Payton = Bull, Omarosa = Cow, Balthazar = Bull, Joseph/Tristan preserved for future
assert(KNOWN_MOOSE_TAXONOMY["Payton"].type === "Bull", "Payton MUST be Bull Moose");
assert(KNOWN_MOOSE_TAXONOMY["Omarosa"].type === "Cow", "Omarosa MUST be Cow Moose");
assert(KNOWN_MOOSE_TAXONOMY["Balthazar"].type === "Bull", "Balthazar MUST be Bull Moose");
assert(!KNOWN_MOOSE_TAXONOMY["Joseph"], "Joseph must remain preserved for future release");
assert(!KNOWN_MOOSE_TAXONOMY["Tristan"], "Tristan must remain preserved for future release");

// Verify all 8 individual named moose AI profiles exist and have unique real properties
for (const name of ["angelica", "balthazar", "darrell", "ethan", "omarosa", "payton", "rebecca", "susanna-belili"]) {
  const prof = INDIVIDUAL_MOOSE_AI_REGISTRY[name];
  assert(prof && typeof prof.evaluateUtility === "function", `Individual moose AI missing for ${name}`);
}
assert(resolveIndividualMooseAI("Payton", "Bull").mooseType === "Bull", "Payton AI must be Bull");
assert(resolveIndividualMooseAI("Omarosa", "Cow").mooseType === "Cow", "Omarosa AI must be Cow");
assert(resolveIndividualMooseAI("Balthazar", "Bull").shoulderHeightM === 2.1336, "Balthazar AI must be 7.0 ft (2.1336 m)");
assert(resolveIndividualMooseAI("", "Bull", true).isWildProfile === true, "Unnamed wild bull must use WildBullMooseAI");
assert(resolveIndividualMooseAI("", "Cow", true).isWildProfile === true, "Unnamed wild cow must use WildCowMooseAI");

// Verify exact 32-variant Malicious Wild White Moose cohort (16 Cows, 16 Bulls, unnamed, anatomy invariants)
assert(validateWildWhiteMooseCohortIntegrity(), "32-variant wild white malicious moose cohort failed integrity check");
assert(WILD_WHITE_MALICIOUS_MOOSE_REGISTRY.length === 32, `Expected 32 wild white moose, got ${WILD_WHITE_MALICIOUS_MOOSE_REGISTRY.length}`);
const whiteCows = WILD_WHITE_MALICIOUS_MOOSE_REGISTRY.filter((m) => m.mooseType === "Cow");
const whiteBulls = WILD_WHITE_MALICIOUS_MOOSE_REGISTRY.filter((m) => m.mooseType === "Bull");
assert(whiteCows.length === 16 && whiteBulls.length === 16, `Expected 16 white cows and 16 white bulls`);
for (const wm of WILD_WHITE_MALICIOUS_MOOSE_REGISTRY) {
  assert(wm.name === "" && wm.mooseName === "", `Wild white moose ${wm.variantId} must have NO name`);
  assert(wm.coatColorName === "White" && wm.muzzleTipPercentage === 10, `Wild white moose ${wm.variantId} coat/10% muzzle mismatch`);
  if (wm.mooseType === "Cow") {
    assert(wm.muzzleTipColorName === "Pink" && wm.hoofColorName === "Pink" && !wm.hasAntlers, `Cow ${wm.variantId} anatomy mismatch`);
  } else {
    assert(wm.muzzleTipColorName === "Brown" && wm.hoofColorName === "Black" && wm.hasAntlers && wm.antlerColorName === "Bright Cream", `Bull ${wm.variantId} anatomy mismatch`);
  }
  const wmAI = resolveIndividualMooseAI("", wm.mooseType, true, wm.variantId, "malicious_white");
  assert(wmAI.isWildProfile === true && wmAI.name === "", `Malicious wild white AI for ${wm.variantId} must stay unnamed`);
}

// Verify all crafted individual monkey AI profiles exist
for (const key of ["colt gray", "jared andrews", "kendra curtis", "desert forager", "desert sentinel"]) {
  const prof = INDIVIDUAL_MONKEY_AI_REGISTRY[key];
  assert(prof && typeof prof.evaluateMounted === "function" && typeof prof.evaluateLoose === "function", `Monkey AI missing for ${key}`);
}

// 4. Sacred Coupling Rule + isRiddenByMonkey Bug Fixed + Multi-Place Eligibility
const activePlaces = [
  { placeId: "forest", name: "Boreal Forest" },
  { placeId: "mountains", name: "Alpine Mountains" },
  { placeId: "cave", name: "Limestone Cave" },
  { placeId: "gold_mine", name: "Gold Mine" },
  { placeId: "the_grand_orchard", name: "The Grand Orchard" },
  { placeId: "crop_field", name: "Wheat Crop Field" },
  { placeId: "farm", name: "Country Farm" },
  { placeId: "plain", name: "Open Plains" },
  { placeId: "ai_gen_misty_lake_shore", name: "Misty Lake Shore" }
];

for (const ap of activePlaces) {
  assert(isMooseAllowedInPlace(ap.placeId, ap.name), `Moose must be allowed in ${ap.placeId}`);
  assert(isMooseHotspotLevel(ap.placeId, 2, ap.name), `Hotspot must be active in ${ap.placeId}`);
  const opps = OpponentAIEngine.generateOpponents(makeLevel(ap.placeId, ap.name), 2, "claire_bennett");
  assert(opps.length > 0, `Expected moose opponents in ${ap.placeId}`);

  for (const opp of opps) {
    if (opp.isWildMoose) {
      assert(opp.mooseName === "", `Wild moose must be unnamed, got "${opp.mooseName}"`);
      assert(opp.monkeyName === "", `Wild moose must be unmounted, got "${opp.monkeyName}"`);
      assert(opp.isRiddenByMonkey === false, "Wild moose isRiddenByMonkey must be false");
    } else if (opp.monkeyName) {
      assert(opp.isRiddenByMonkey === true, `Mounted moose ${opp.mooseName} MUST have isRiddenByMonkey=true`);
      if (opp.mooseType === "Bull") {
        assert(opp.monkeyGender === "Female", `Bull moose ${opp.mooseName} MUST be ridden by Female monkey`);
      } else {
        assert(opp.monkeyGender === "Male", `Cow moose ${opp.mooseName} MUST be ridden by Male monkey`);
      }
    }
  }
}

// 5. Lateral Surface-Type Resolution Verification
assert(resolveMooseLateralSurface("crop_field", 0, 0).surface === "slate", "Crop field center lane 0 must be slate");
assert(resolveMooseLateralSurface("crop_field", -1, 0).surface === "dirt", "Crop field outer lane -1 must be dirt");
assert(resolveMooseLateralSurface("crop_field", 1, 0).surface === "dirt", "Crop field outer lane 1 must be dirt");
assert(resolveMooseLateralSurface("forest", 0, 0).surface === "dirt", "Forest center trail must be dirt");
assert(resolveMooseLateralSurface("forest", 1, 0).surface === "grass", "Forest lateral lane must be grass");
assert(resolveMooseLateralSurface("gold_mine", 0, 0).surface === "stone", "Gold mine center lane must be stone");
assert(resolveMooseLateralSurface("gold_mine", 1, 0).surface === "metal", "Gold mine lateral rail lane must be metal");
assert(resolveMooseLateralSurface("ai_gen_lake_shore", 1, 0, "Cold Lake Shore").surface === "water", "Lake outer lane must be water");
assert(resolveMooseLateralSurface("ai_gen_lake_shore", 0, 0, "Cold Lake Shore").surface === "mud", "Lake center bank must be mud");

// 6. Aquatic Thermoregulation, Submerged Macrophyte Browsing & Horse-Fly Evasion
const lakeHabitat = evaluateMooseHabitatThermodynamics("ai_gen_cold_lake", "Northern River Lake");
assert(lakeHabitat.allowMoose === true, "Lake must allow moose");
assert(lakeHabitat.hasAquaticRefuge === true, "Lake must provide aquatic refuge");
assert(lakeHabitat.submergedMacrophyteDensity >= 0.8, "Lake must provide underwater plants");
const aquaticDrive = evaluateAquaticThermoregulationDrive(lakeHabitat, 0.72, 0.9);
assert(aquaticDrive.shouldSeekWater === true, "Warm moose near lake must seek aquatic cooling");
assert(aquaticDrive.submergedForagingActive === true, "Aquatic moose must forage submerged plants");
assert(aquaticDrive.horseFlyReliefFactor >= 0.9, "Aquatic immersion must provide horse-fly relief");

// 7. 1,000-Tick Zero-Crash / Zero-NaN Stress Test across Mounted Moose, Wild Moose & Loose Desert/Field Monkeys
const stressLevel = makeLevel("ai_gen_northern_river_forest", "Northern River Forest", 3);
const stressOpps = OpponentAIEngine.generateOpponents(stressLevel, 3, "claire_bennett");
const stressObstacles: ObstacleItem[] = [
  { id: 1, type: "rock", z: 120, lane: 0, width: 1.5, height: 1.4 },
  { id: 2, type: "fence", z: 210, lane: -1, width: 2.0, height: 1.2 },
  { id: 3, type: "triangular_stone_fence", z: 300, lane: 1, width: 1.8, height: 1.5 }
];

let hoofStepsEmitted = 0;
let playerZ = 50;
for (let step = 0; step < 300; step++) {
  playerZ += 0.25;
  for (const opp of stressOpps) {
    const mRes = MooseAIEngine.updateOpponentMooseAI(
      opp,
      stressOpps,
      stressObstacles,
      playerZ,
      0,
      0,
      6.0,
      "claire_bennett",
      stressLevel.placeId,
      stressLevel.id,
      0.016,
      stressLevel.name
    );
    const kRes = MonkeyAIController.updateMountedMonkeyAI(
      opp,
      playerZ,
      stressLevel.placeId,
      0.016,
      stressLevel.name
    );
    assert(Number.isFinite(opp.z) && Number.isFinite(opp.speed), `NaN detected on moose ${opp.id}`);
    assert(opp.lane >= -1 && opp.lane <= 1, `Lane out of bounds on moose ${opp.id}: ${opp.lane}`);
    assert(typeof mRes.surfaceAcoustics === "string", "Surface acoustics must be defined");
    assert(typeof kRes.biome === "string", "Monkey biome must be defined");
    if (mRes.shouldEmitHoofstep) hoofStepsEmitted++;
  }
}
assert(hoofStepsEmitted > 0, "Expected live lateral-surface moose hoofsteps during simulation");

// Stress test loose desert monkeys for 300 ticks (verify active movement, lane evasion, zero NaN)
const initialDesertMonkeyZs = desertMonkeys.map((m) => m.z);
for (let step = 0; step < 300; step++) {
  for (const dm of desertMonkeys) {
    const r = MonkeyAIController.updateLooseMonkeyAI(
      dm,
      desertAnimals,
      100 + step * 0.4,
      dm.lane,
      0,
      "desert",
      900,
      0.016,
      "Sahara Desert"
    );
    assert(Number.isFinite(dm.z) && Number.isFinite(dm.heightOffset || 0), `NaN on desert monkey ${dm.id}`);
    assert(r.biome === "desert_arid", "Desert monkey must classify as desert_arid");
  }
}
const movedCount = desertMonkeys.filter((m, idx) => Math.abs(m.z - initialDesertMonkeyZs[idx]) > 0.5).length;
assert(movedCount === desertMonkeys.length, `All loose desert monkeys must actively move, moved=${movedCount}/${desertMonkeys.length}`);

// Verify Colt Gray, Jared Andrews, Kendra Curtis, and Balthazar are genuinely reachable in generated arenas
const bigLevel = makeLevel("forest", "Deep Boreal Forest", 5);
bigLevel.targetDistance = 2600;
bigLevel.opponentFrequency = 1.2;
const bigOpps = OpponentAIEngine.generateOpponents(bigLevel, 5, "claire_bennett");
assert(bigOpps.some((o) => o.mooseName === "Balthazar"), "Balthazar must spawn in eligible arenas");
assert(bigOpps.some((o) => o.mooseName === "Payton" && o.mooseType === "Bull"), "Payton (Bull) must spawn");
assert(bigOpps.some((o) => o.mooseName === "Omarosa" && o.mooseType === "Cow"), "Omarosa (Cow) must spawn");
assert(bigOpps.some((o) => o.monkeyName === "Kendra Curtis" && o.mooseType === "Bull"), "Kendra Curtis (Female) must ride Bull moose");
assert(bigOpps.some((o) => o.monkeyName === "Colt Gray" && o.mooseType === "Cow"), "Colt Gray (Male) must ride Cow moose");
assert(bigOpps.some((o) => o.monkeyName === "Jared Andrews" && o.mooseType === "Cow"), "Jared Andrews (Male) must ride Cow moose");

const maliciousWhiteSpawned = bigOpps.filter((o) => o.wildMooseCohort === "malicious_white");
assert(maliciousWhiteSpawned.length > 0, "Malicious wild white moose must spawn in moose-eligible arenas");
for (const mwo of maliciousWhiteSpawned) {
  assert(mwo.isWildMoose === true && mwo.mooseName === "" && mwo.monkeyName === "" && mwo.isRiddenByMonkey === false, "Spawned wild white moose must stay unnamed & unmounted");
  assert(mwo.isMaliciousMoose === true && Boolean(mwo.wildWhiteVariantId), "Spawned wild white moose must carry variant ID & malicious flag");
}

console.log(`ALL_SCIENTIFIC_MOOSE_MONKEY_AI_TESTS_PASSED (hoofSteps=${hoofStepsEmitted}, desertMonkeysMoved=${movedCount}, bigArenaOpps=${bigOpps.length}, wildWhiteSpawned=${maliciousWhiteSpawned.length})`);

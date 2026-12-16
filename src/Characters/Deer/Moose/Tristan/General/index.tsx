/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TRISTAN_DIMENSIONS } from "../Description/Dimensions";
import { TRISTAN_CAPABILITIES, TristanMovements } from "../Animations/Movements";
import { tristanSoundSynthesizer } from "../Sound/Synthesizer";
import { TristanTelemetryBridgeC } from "../C";
import { TristanKinematicsKernelCPP } from "../C_Plus_Plus";
import { TristanBehaviorFSM_CSharp } from "../C_Sharp";
import { TristanGrowthModelerPython } from "../Python";
import { TristanAudioGuardRust } from "../Rust";
import { TristanSpatialProximityWASM } from "../Web_Assembly";

export const TristanMooseGeneral = {
  version: "1.0.0",
  id: "tristan_moose_villain",
  name: "Tristan",
  species: "Alces alces (Platinum Oversized Yearling Bull Moose)",
  gender: "Male (Oversized Yearling Bull)",
  role: "Villain / Incarcerated Fugitive Saboteur",
  dimensions: TRISTAN_DIMENSIONS,
  capabilities: TRISTAN_CAPABILITIES,
  movements: TristanMovements,
  sound: tristanSoundSynthesizer,
  polyglot: {
    c: TristanTelemetryBridgeC,
    cpp: TristanKinematicsKernelCPP,
    csharp: TristanBehaviorFSM_CSharp,
    python: TristanGrowthModelerPython,
    rust: TristanAudioGuardRust,
    wasm: TristanSpatialProximityWASM
  },
  colorPalette: {
    bodyColor: "Platinum",
    antlerColor: "Gray",
    hoofColor: "Gold",
    muzzleColor: "Reddish-brown (10% from tip of muzzle)"
  },
  eyes: {
    color: "Green"
  },
  traits: {
    religion: "Christianity (Exclusively)",
    babylonian: true,
    malicious: true,
    materialistic: true,
    greedy: true,
    capitalist: true,
    oversizedYearlingBull: true
  },
  criminalRecord: {
    estimatedDebtUSD: 20999894.82,
    taxOpposition: "Tax protester opposing American taxation systems",
    firingIncident: "Fired from his job for causing chaos at a taxation office someplace",
    iceCreamFactoryAttack: "Blew up an ice cream factory in revenge against the company that fired him",
    fugitiveEra: "Was on the run for years",
    currentStatus: "Serving prison time",
    foundIn: "Prison (not yet implemented, planned for future release)"
  },
  trivia: {
    summary:
      "Tristan is a 7-foot platinum oversized yearling bull moose with gray antlers, green eyes, gold hooves, and a reddish-brown muzzle tip covering 10% from the tip of his muzzle. Materialistic, greedy, capitalist, and exclusively Christian, he fell into $20,999,894.82 in debt after causing chaos at a taxation office, blew up an ice cream factory for revenge, fled for years, and is today serving prison time (Prison encounter planned for future implementation)."
  }
};

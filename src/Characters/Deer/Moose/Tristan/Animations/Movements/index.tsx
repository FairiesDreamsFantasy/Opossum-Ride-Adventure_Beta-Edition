/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TristanMovementState {
  isWalking: boolean;
  isTrotting: boolean;
  isCantering: boolean;
  isGalloping: boolean;
  isSprinting: boolean;
  isCharging: boolean;
  isIncarcerated: boolean;
}

export const TRISTAN_CAPABILITIES = {
  movement: [
    "walk",
    "trot",
    "canter",
    "gallop",
    "sprint",
    "yearling_bull_charge"
  ],
  combat: [
    "gray_antler_ram",
    "gold_hoof_stomp",
    "explosive_sabotage_flashback"
  ],
  criminalHistory: [
    "tax_protest_chaos_at_taxation_office",
    "ice_cream_factory_bombing",
    "multi_year_fugitive_evasion",
    "currently_serving_prison_sentence"
  ]
};

export const TristanMovements = {
  calculatePhysics: (stateOrSprinting: TristanMovementState | boolean, timer: number) => {
    let speed = 1.25;
    if (typeof stateOrSprinting === "boolean") {
      speed = stateOrSprinting ? 2.6 : 1.25;
    } else if (stateOrSprinting.isIncarcerated) {
      speed = 0.45; // Measured cell pacing
    } else if (stateOrSprinting.isSprinting || stateOrSprinting.isCharging) {
      speed = 2.6;
    } else if (stateOrSprinting.isGalloping) {
      speed = 1.9;
    } else if (stateOrSprinting.isCantering) {
      speed = 1.45;
    }
    const stride = Math.sin(timer * 6.2) * speed * 3.0;
    return { stride, speed };
  }
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Tristan Custody & Villain State Machine
 * C# (.NET/Mono Strong-Type Emulation Bridge)
 */

export type TristanCustodyState =
  | "Incarcerated"
  | "PacingCell"
  | "FugitiveFlashback"
  | "AntlerCharge"
  | "Halted";

export interface ITristanStateDescriptor {
  id: string;
  custodyLocation: "Prison (Pending Implementation)";
  state: TristanCustodyState;
  debtUsd: number;
}

export class TristanBehaviorFSM_CSharp {
  private static descriptor: ITristanStateDescriptor = {
    id: "tristan_moose_villain",
    custodyLocation: "Prison (Pending Implementation)",
    state: "Incarcerated",
    debtUsd: 20999894.82
  };

  public static getDescriptor(): ITristanStateDescriptor {
    return { ...this.descriptor };
  }

  public static transition(nextState: TristanCustodyState): TristanCustodyState {
    this.descriptor.state = nextState;
    return this.descriptor.state;
  }
}

export default TristanBehaviorFSM_CSharp;

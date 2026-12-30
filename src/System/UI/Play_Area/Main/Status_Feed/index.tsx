/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import React from "react";
import { Opponent } from "../../../../../types";
import {
  BehaviorAnalyzerView,
  HotspotVisualizerView,
  TrajectoryPredictorView
} from "../../../../AI/In-Game";

interface StatusFeedProps {
  showFeed: boolean;
  statusMessage: string;
  opponents: Opponent[];
  playerZ: number;
  playerSpeed: number;
  opponentZFallback: number;
}

/**
 * StatusFeed Component
 * Displays system alerts, logs, and mathematical AI predictors.
 * Protected against arbitrary changes.
 */
export const StatusFeed: React.FC<StatusFeedProps> = ({
  showFeed,
  statusMessage,
  opponents,
  playerZ,
  playerSpeed,
  opponentZFallback
}) => {
  if (!showFeed) return null;

  const firstOpponent = opponents[0];
  const opponentZ = firstOpponent ? firstOpponent.z : opponentZFallback;
  const opponentSpeed = firstOpponent ? (firstOpponent.isCharging ? firstOpponent.speed : firstOpponent.speed * 0.2) : 0;
  const isBullPresent = opponents.some((o) => o.mooseType === "Bull");

  return (
    <div className="w-full flex flex-col gap-4 pt-3 border-t border-green-900">
      <div className="w-full flex flex-col gap-1.5">
        <p className="text-xs text-green-500 font-mono font-semibold">Live Feed Alerts</p>
        <p className="text-sm text-green-200 font-mono py-2 border-b border-green-900/60 min-h-[40px]">
          {statusMessage}
        </p>
      </div>

      {/* Responsive predictor strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <BehaviorAnalyzerView isBull={isBullPresent} />
        <HotspotVisualizerView
          playerZ={playerZ}
          opponentZ={opponentZ}
        />
        <TrajectoryPredictorView
          playerZ={playerZ}
          playerSpeed={playerSpeed}
          opponentZ={opponentZ}
          opponentSpeed={opponentSpeed}
        />
      </div>
    </div>
  );
};

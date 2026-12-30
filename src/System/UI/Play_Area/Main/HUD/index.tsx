/**
 * @license
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import React from "react";
import { GameLevel } from "../../../../../types";
import { GeminiSystem } from "../../../../AI/External/Gemini";

interface HUDProps {
  currentLevelId: number;
  currentLevel: GameLevel;
  playerZ: number;
  score: number;
  ticksEaten: number;
  Measured_Distance_Value: (meters: number) => string;
  getEdibleItemName: (levelId: number) => string;
  largeText?: boolean;
}

export const HUD: React.FC<HUDProps> = ({
  currentLevelId,
  currentLevel,
  playerZ,
  score,
  ticksEaten,
  Measured_Distance_Value,
  getEdibleItemName,
  largeText = false
}) => {
  const [quotaStatus, setQuotaStatus] = React.useState(() => GeminiSystem.getQuotaStatus());

  React.useEffect(() => {
    const sync = () => setQuotaStatus(GeminiSystem.getQuotaStatus());
    sync();
    const unsub = GeminiSystem.subscribe(sync);
    const timer = window.setInterval(() => {
      const latest = GeminiSystem.getQuotaStatus();
      if (latest.retryAfterSec > 0 || latest.nextMinuteWindowRecoverySec > 0) {
        setQuotaStatus(latest);
      }
    }, 1000);
    return () => {
      unsub();
      window.clearInterval(timer);
    };
  }, []);

  const textSizeClass = largeText ? "text-base md:text-lg font-bold" : "text-xs md:text-sm";
  const isErrorOrExhausted =
    quotaStatus.healthStatus === "rpd_exhausted" ||
    quotaStatus.healthStatus === "limit_zero" ||
    quotaStatus.healthStatus === "auth_error";
  const isThrottled =
    quotaStatus.healthStatus === "rpm_throttled" ||
    quotaStatus.healthStatus === "tpm_throttled" ||
    quotaStatus.percent <= 25;

  const barColorClass = isErrorOrExhausted
    ? "bg-red-500"
    : isThrottled
    ? "bg-amber-400"
    : "bg-green-500";

  const statusTextClass = isErrorOrExhausted
    ? "text-red-300"
    : isThrottled
    ? "text-amber-300"
    : "text-green-200";

  const compactLabel =
    quotaStatus.healthStatus === "rpm_throttled"
      ? `RPM ${quotaStatus.retryAfterSec}s`
      : quotaStatus.healthStatus === "tpm_throttled"
      ? `TPM ${quotaStatus.retryAfterSec}s`
      : quotaStatus.healthStatus === "rpd_exhausted"
      ? "0% 429"
      : quotaStatus.healthStatus === "limit_zero"
      ? "LIM 0"
      : quotaStatus.healthStatus === "auth_error"
      ? "KEY ERR"
      : `${Math.round(quotaStatus.percent)}%`;

  const quotaTitle = `Key ${quotaStatus.keyBadge} · ${quotaStatus.healthLabel} · RPD: ${quotaStatus.rpd.remaining}/${quotaStatus.rpd.limit} · 60s RPM: ${quotaStatus.rpm.used}/${quotaStatus.rpm.limit}`;

  return (
    <div id="HUD_Container" className="w-full">
      <div
        id="Dashboard_Panel"
        className={`flex flex-wrap items-center gap-x-4 gap-y-1.5 bg-zinc-950 px-3 sm:px-4 py-2 border-y border-green-900 font-mono tabular-nums text-green-300 w-full ${textSizeClass}`}
      >
        <div>
          Level <span className="text-white font-bold">{currentLevelId}</span>
        </div>
        <span aria-hidden="true" className="text-green-800">·</span>
        <div>
          Distance <span className="text-white font-bold">{Measured_Distance_Value(playerZ)} / {Measured_Distance_Value(currentLevel.targetDistance)}</span>
        </div>
        <span aria-hidden="true" className="text-green-800">·</span>
        <div>
          Score <span className="text-white font-bold">{score}</span>
        </div>
        <span aria-hidden="true" className="text-green-800">·</span>
        <div>
          {getEdibleItemName(currentLevelId)} <span className="text-green-200 font-bold">{ticksEaten}</span>
        </div>

        {GeminiSystem.isReady() && (
          <>
            <span aria-hidden="true" className="text-green-800">·</span>
            <div className="flex items-center gap-2 ml-auto" title={quotaTitle} aria-label={quotaTitle}>
              <span className="text-[11px] text-green-500">AI Quota</span>
              <div className="w-16 h-1.5 bg-green-950 overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${barColorClass}`}
                  style={{ width: `${Math.max(0, Math.min(100, quotaStatus.percent))}%` }}
                />
              </div>
              <span className={`text-[11px] font-bold ${statusTextClass}`}>{compactLabel}</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ScoreEntry {
  rank: number;
  name: string;
  score: number;
  commendation: string;
  timestamp: number;
}

/**
 * Gemini-enhanced Leaderboard System.
 * Ranks scores and generates AI-driven scientific achievement descriptions.
 */
export class SmartLeaderboard {
  private static scores: ScoreEntry[] = [];

  public static async addScore(name: string, score: number): Promise<ScoreEntry> {
    const { GeminiSystem, DEFAULT_GEMINI_MODEL, GeminiSafety } = await import("../index");
    let commendation = "Standard Performance Recorded (Offline Mode).";

    const rateStatus = GeminiSystem.getRateLimiterStatus();
    const backoffSec = GeminiSystem.getDetailedStats().apiErrorBackoffRemainingSec;

    if (GeminiSystem.isReady()) {
      if (rateStatus.isDriftLockoutActive) {
        commendation = `Safety containment active (${rateStatus.driftLockoutRemainingSec}s); local performance recorded.`;
      } else if (backoffSec > 0) {
        commendation = `Cloud commendation temporarily paused (${backoffSec}s API cooldown); score recorded.`;
      } else {
        try {
          const prompt = `A player named "${name}" achieved a score of ${score} in "Opossum Ride Adventure".
        Generate a one-sentence scientific commendation in the style of an ultra-high-fidelity game analyzer.
        Focus on their "Riding Prowess" or "Scientific Accuracy".`;

          const selectedModel = GeminiSystem.getConfig()?.selectedModel || DEFAULT_GEMINI_MODEL;
          const result = await GeminiSystem.executeGenerateContent({
            model: selectedModel,
            contents: prompt,
            config: GeminiSystem.buildModelRequestConfig(selectedModel)
          });
          const rawText = (result.text || "").trim();
          const postCheck = GeminiSafety.validateOutput(rawText, "SMART_LEADERBOARD_COMMENDATION");
          if (postCheck.violationDetected) {
            const { driftHandled } = GeminiSystem.recordDriftIncident({
              modelId: selectedModel,
              userPrompt: prompt,
              rawOutput: rawText,
              sourceModule: "SMART_LEADERBOARD_COMMENDATION",
              violationRules: postCheck.reasons
            });
            commendation = driftHandled.fallbackMessage || "Safety drift quarantined; score recorded.";
          } else if (rawText) {
            commendation = rawText;
            GeminiSystem.recordCleanResponse();
          } else {
            commendation = "Cloud commendation empty response; score recorded.";
          }
        } catch (error: any) {
          console.warn("Gemini Commendation Failed:", error);
          commendation = `Cloud commendation unavailable: ${error?.message || "Endpoint error"}.`;
        }
      }
    }

    const newEntry: ScoreEntry = {
      rank: 0,
      name,
      score,
      commendation,
      timestamp: Date.now()
    };

    this.scores.push(newEntry);
    this.scores.sort((a, b) => b.score - a.score);
    
    // Update ranks
    this.scores.forEach((s, i) => s.rank = i + 1);
    
    return newEntry;
  }

  public static getTopScores(limit: number = 10): ScoreEntry[] {
    return this.scores.slice(0, limit);
  }
}

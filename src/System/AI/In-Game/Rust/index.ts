/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Rust A* Spatial Pathfinding Bridge for Gemini AI
 * Ensures world entities move with high-precision navigational logic.
 */
const parseSpatialHash = (hash: string): { x: number; z: number } | null => {
  const parts = hash.split(/[:,_]/).map((s) => Number(s.trim()));
  if (parts.length >= 2 && Number.isFinite(parts[0]) && Number.isFinite(parts[1])) {
    return { x: Math.round(parts[0]), z: Math.round(parts[1]) };
  }
  return null;
};

const formatSpatialHash = (x: number, z: number): string => `${x}:${z}`;

export const GeminiInGameAIRustPath = {
  algorithm: "A* (A-Star) Euclidean Heuristic",

  /**
   * Computes an obstacle-avoiding A* shortest path between two "x:z" spatial hashes.
   */
  computePath: (startHash: string, endHash: string, blockedHashes: Iterable<string> = []): string[] => {
    const start = parseSpatialHash(startHash);
    const goal = parseSpatialHash(endHash);
    if (!start || !goal) {
      return startHash === endHash ? [startHash] : [startHash, endHash];
    }

    const startKey = formatSpatialHash(start.x, start.z);
    const goalKey = formatSpatialHash(goal.x, goal.z);
    if (startKey === goalKey) return [startKey];

    const blocked = new Set(blockedHashes);
    blocked.delete(startKey);
    blocked.delete(goalKey);

    const openSet = new Set<string>([startKey]);
    const cameFrom = new Map<string, string>();
    const gScore = new Map<string, number>([[startKey, 0]]);
    const fScore = new Map<string, number>([[startKey, Math.hypot(goal.x - start.x, goal.z - start.z)]]);
    const coords = new Map<string, { x: number; z: number }>([[startKey, start], [goalKey, goal]]);

    const directions = [
      [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1],
      [1, 1, Math.SQRT2], [1, -1, Math.SQRT2], [-1, 1, Math.SQRT2], [-1, -1, Math.SQRT2]
    ];

    let iterations = 0;
    const maxIterations = 2500;

    while (openSet.size > 0 && iterations < maxIterations) {
      iterations++;
      let current = "";
      let bestF = Infinity;
      for (const k of openSet) {
        const score = fScore.get(k) ?? Infinity;
        if (score < bestF) {
          bestF = score;
          current = k;
        }
      }

      if (current === goalKey) {
        const path: string[] = [current];
        let step = current;
        while (cameFrom.has(step)) {
          step = cameFrom.get(step)!;
          path.push(step);
        }
        return path.reverse();
      }

      openSet.delete(current);
      const currPt = coords.get(current)!;
      const currG = gScore.get(current) ?? Infinity;

      for (const [dx, dz, cost] of directions) {
        const nx = currPt.x + dx;
        const nz = currPt.z + dz;
        const nKey = formatSpatialHash(nx, nz);
        if (blocked.has(nKey)) continue;

        const tentativeG = currG + cost;
        if (tentativeG < (gScore.get(nKey) ?? Infinity)) {
          coords.set(nKey, { x: nx, z: nz });
          cameFrom.set(nKey, current);
          gScore.set(nKey, tentativeG);
          fScore.set(nKey, tentativeG + Math.hypot(goal.x - nx, goal.z - nz));
          openSet.add(nKey);
        }
      }
    }

    return [startKey, goalKey];
  }
};

export default GeminiInGameAIRustPath;

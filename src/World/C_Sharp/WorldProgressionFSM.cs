// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - World Progression State Machine (C#)

using System.Collections.Generic;

namespace OpossumRide.World
{
    public sealed class WorldProgressionFSM
    {
        private readonly HashSet<int> _unlockedWorlds = new HashSet<int> { 1 };

        public bool IsWorldUnlocked(int worldNumber) => _unlockedWorlds.Contains(worldNumber);

        public void UnlockWorld(int worldNumber)
        {
            if (worldNumber >= 1 && worldNumber <= 4)
            {
                _unlockedWorlds.Add(worldNumber);
            }
        }
    }
}

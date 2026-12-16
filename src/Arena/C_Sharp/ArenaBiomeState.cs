// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - Arena Biome Acoustic & Microclimate Registry (C#)

using System.Collections.Generic;

namespace OpossumRide.Arena
{
    public sealed class ArenaBiomeState
    {
        public string PlaceId { get; }
        public double KineticFriction { get; }
        public double ReverbRt60Seconds { get; }

        public ArenaBiomeState(string placeId, double kineticFriction, double reverbRt60Seconds)
        {
            PlaceId = placeId;
            KineticFriction = kineticFriction;
            ReverbRt60Seconds = reverbRt60Seconds;
        }
    }

    public sealed class ArenaBiomeRegistry
    {
        private readonly Dictionary<string, ArenaBiomeState> _entries = new Dictionary<string, ArenaBiomeState>();

        public void Register(ArenaBiomeState state) => _entries[state.PlaceId] = state;

        public bool TryGet(string placeId, out ArenaBiomeState state) => _entries.TryGetValue(placeId, out state);
    }
}

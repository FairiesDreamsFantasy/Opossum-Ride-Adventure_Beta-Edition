// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - Fauna Behavioral State Machine (C#)

using System;
using System.Collections.Generic;

namespace OpossumRide.Characters
{
    public enum FaunaBehaviorState
    {
        Idle,
        Grazing,
        Alert,
        Fleeing,
        Trotting
    }

    public sealed class FaunaBehaviorFSM
    {
        private readonly Dictionary<string, FaunaBehaviorState> _states = new Dictionary<string, FaunaBehaviorState>();

        public void InitializeEntity(string entityId)
        {
            if (!string.IsNullOrWhiteSpace(entityId) && !_states.ContainsKey(entityId))
            {
                _states[entityId] = FaunaBehaviorState.Grazing;
            }
        }

        public FaunaBehaviorState EvaluateProximity(string entityId, double alertDistanceMeters)
        {
            if (!_states.ContainsKey(entityId))
            {
                return FaunaBehaviorState.Idle;
            }

            FaunaBehaviorState next = alertDistanceMeters < 8.0
                ? FaunaBehaviorState.Fleeing
                : alertDistanceMeters < 20.0
                    ? FaunaBehaviorState.Alert
                    : FaunaBehaviorState.Grazing;

            _states[entityId] = next;
            return next;
        }
    }
}

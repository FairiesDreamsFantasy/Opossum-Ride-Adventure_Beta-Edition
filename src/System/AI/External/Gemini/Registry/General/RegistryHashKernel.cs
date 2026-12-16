// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - Gemini Registry Key Hash & Lookup Contract (C#)

using System;

namespace OpossumRide.Gemini.Registry
{
    public static class RegistryHashKernel
    {
        public static uint ComputeKeyHash(string key)
        {
            if (string.IsNullOrEmpty(key)) return 2166136261u;
            uint hash = 2166136261u;
            foreach (char ch in key)
            {
                hash ^= (byte)(ch & 0xFF);
                hash *= 16777619u;
            }
            return hash;
        }
    }
}

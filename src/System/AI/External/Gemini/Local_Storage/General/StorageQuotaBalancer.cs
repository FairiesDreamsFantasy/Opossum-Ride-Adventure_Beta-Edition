// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - Gemini Local Storage LRU Serialization Budget (C#)

using System;

namespace OpossumRide.Gemini.LocalStorage
{
    public static class StorageQuotaBalancer
    {
        public static int ComputeEvictionCount(int currentItems, long currentBytes, long maxBytes)
        {
            if (currentBytes <= maxBytes || currentItems <= 0) return 0;
            double avgBytesPerItem = Math.Max(1.0, (double)currentBytes / currentItems);
            long excess = currentBytes - maxBytes;
            return Math.Min(currentItems, (int)Math.Ceiling(excess / avgBytesPerItem));
        }
    }
}

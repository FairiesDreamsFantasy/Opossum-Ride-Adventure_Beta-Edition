// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - Sovereign Hardware Interop & Telemetry Guard (C#)

using System;

namespace OpossumRide.Hardware
{
    public readonly struct VirtualHardwareSnapshot
    {
        public double CpuUtilizationPercent { get; }
        public double FrameTimeMs { get; }
        public long MonotonicTick { get; }

        public VirtualHardwareSnapshot(double cpuUtilizationPercent, double frameTimeMs, long monotonicTick)
        {
            CpuUtilizationPercent = Math.Max(0.0, Math.Min(100.0, cpuUtilizationPercent));
            FrameTimeMs = Math.Max(0.1, frameTimeMs);
            MonotonicTick = monotonicTick;
        }
    }
}

// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - Gemini Ramps & Stairways Incline Mechanics (C#)

using System;

namespace OpossumRide.Gemini.RampsAndStairways
{
    public static class RampSlopeMechanics
    {
        public static (double parallelForceN, double normalForceN) ResolveInclineForces(
            double massKg,
            double slopeDegrees,
            double gravityMs2 = 9.81
        )
        {
            double rad = Math.Max(-75.0, Math.Min(75.0, slopeDegrees)) * (Math.PI / 180.0);
            double weight = Math.Max(0.1, massKg) * gravityMs2;
            return (weight * Math.Sin(rad), weight * Math.Cos(rad));
        }

        public static bool IsErgonomicStairRatio(double riserHeightCm, double treadDepthCm)
        {
            double twoRPlusT = 2.0 * riserHeightCm + treadDepthCm;
            return twoRPlusT >= 58.0 && twoRPlusT <= 66.0;
        }
    }
}

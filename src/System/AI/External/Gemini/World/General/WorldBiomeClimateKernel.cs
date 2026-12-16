// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - Gemini World Hypsometric Air Density & Climate Kernel (C#)

using System;

namespace OpossumRide.Gemini.World
{
    public static class WorldBiomeClimateKernel
    {
        private const double GasConstantAir = 287.058;

        public static double ComputeAirDensityKgM3(double elevationMeters, double temperatureCelsius = 18.0)
        {
            double h = Math.Max(-400.0, Math.Min(12000.0, elevationMeters));
            double pressurePa = 101325.0 * Math.Pow(1.0 - 2.25577e-5 * h, 5.25588);
            double tempKelvin = Math.Max(180.0, temperatureCelsius + 273.15);
            return pressurePa / (GasConstantAir * tempKelvin);
        }
    }
}

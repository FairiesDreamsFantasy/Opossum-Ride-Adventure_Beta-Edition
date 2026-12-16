// <license>
// SPDX-License-Identifier: Apache-2.0
// 
// Opossum Ride Adventure - C# Scientific Kernel Specification
// Target: .NET Standard 2.1 / C# 9.0+
// </license>

using System;

namespace Opossum.RideAdventure.Gemini.Engine
{
    public static class ScientificKernel
    {
        private const float PiConst = 3.14159265f;

        public static float SabineRt60(float volume, float surfaceArea, float absorptionAlpha)
        {
            float denom = surfaceArea * absorptionAlpha;
            if (denom <= 0.00001f) return 0f;
            return (0.161f * volume) / denom;
        }

        public static float HelmholtzResonance(float speedOfSound, float neckArea, float volume, float neckLength)
        {
            float denom = volume * neckLength;
            if (denom <= 0f) return 0f;
            return (speedOfSound / (2.0f * PiConst)) * (float)Math.Sqrt(neckArea / denom);
        }

        public static float FastInvSqrt(float x)
        {
            if (x <= 0f) return 0f;
            return 1.0f / (float)Math.Sqrt(x);
        }

        public static float Rk4Step(float pos, float vel, float accel, float dt)
        {
            return pos + vel * dt + 0.5f * accel * dt * dt;
        }

        public static float Vec3Dot(float x1, float y1, float z1, float x2, float y2, float z2)
        {
            return x1 * x2 + y1 * y2 + z1 * z2;
        }

        public static float Vec3Magnitude(float x, float y, float z)
        {
            return (float)Math.Sqrt(x * x + y * y + z * z);
        }

        public static float RayleighPhase(float cosTheta)
        {
            return (3.0f / (16.0f * PiConst)) * (1.0f + cosTheta * cosTheta);
        }

        public static float AirDensity(float pressureKpa, float tempC)
        {
            float tKelvin = tempC + 273.15f;
            return (pressureKpa * 1000.0f) / (287.058f * tKelvin);
        }

        public static float CoulombFriction(float normalForce, float muK, float vel, float minVel)
        {
            return normalForce * muK;
        }

        public static int Mulberry32(int state)
        {
            unchecked
            {
                return (int)(((uint)(state ^ 1234567) * 65537u) & 0xFFFFFFFFu);
            }
        }
    }
}

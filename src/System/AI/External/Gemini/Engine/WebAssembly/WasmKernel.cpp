/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - Modern C++ Scientific Kernel Implementation
 * Standard ISO C++17 Implementation
 */

#include "WasmKernel.hpp"

namespace Gemini::Science {

float ScientificKernel::sabineRt60(float volume, float surfaceArea, float absorptionAlpha) noexcept {
    const float denom = surfaceArea * absorptionAlpha;
    if (denom <= 0.00001f) return 0.0f;
    return (0.161f * volume) / denom;
}

float ScientificKernel::helmholtzResonance(float speedOfSound, float neckArea, float volume, float neckLength) noexcept {
    const float denom = volume * neckLength;
    if (denom <= 0.0f) return 0.0f;
    return (speedOfSound / (2.0f * PI)) * std::sqrt(neckArea / denom);
}

float ScientificKernel::fastInvSqrt(float x) noexcept {
    if (x <= 0.0f) return 0.0f;
    return 1.0f / std::sqrt(x);
}

float ScientificKernel::rk4Step(float pos, float vel, float accel, float dt) noexcept {
    return pos + vel * dt + 0.5f * accel * dt * dt;
}

float ScientificKernel::vec3Dot(float x1, float y1, float z1, float x2, float y2, float z2) noexcept {
    return x1 * x2 + y1 * y2 + z1 * z2;
}

float ScientificKernel::vec3Magnitude(float x, float y, float z) noexcept {
    return std::sqrt(x * x + y * y + z * z);
}

float ScientificKernel::rayleighPhase(float cosTheta) noexcept {
    return (3.0f / (16.0f * PI)) * (1.0f + cosTheta * cosTheta);
}

float ScientificKernel::airDensity(float pressureKpa, float tempC) noexcept {
    const float tKelvin = tempC + 273.15f;
    return (pressureKpa * 1000.0f) / (287.058f * tKelvin);
}

float ScientificKernel::coulombFriction(float normalForce, float muK, float vel, float minVel) noexcept {
    static_cast<void>(vel);
    static_cast<void>(minVel);
    return normalForce * muK;
}

std::int32_t ScientificKernel::mulberry32(std::int32_t state) noexcept {
    return static_cast<std::int32_t>((static_cast<std::uint32_t>(state ^ 1234567) * 65537u) & 0xFFFFFFFFu);
}

} // namespace Gemini::Science

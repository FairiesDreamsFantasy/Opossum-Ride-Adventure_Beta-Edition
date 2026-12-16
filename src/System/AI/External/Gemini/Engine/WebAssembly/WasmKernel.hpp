/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Opossum Ride Adventure - Modern C++ Scientific Kernel Header
 * Standard ISO C++17 Specification
 */

#ifndef OPOSSUM_WASM_KERNEL_HPP
#define OPOSSUM_WASM_KERNEL_HPP

#include <cstdint>
#include <cmath>
#include <array>
#include <string>

namespace Gemini::Science {

class ScientificKernel {
public:
    static constexpr float PI = 3.14159265358979323846f;

    static float sabineRt60(float volume, float surfaceArea, float absorptionAlpha) noexcept;
    static float helmholtzResonance(float speedOfSound, float neckArea, float volume, float neckLength) noexcept;
    static float fastInvSqrt(float x) noexcept;
    static float rk4Step(float pos, float vel, float accel, float dt) noexcept;
    static float vec3Dot(float x1, float y1, float z1, float x2, float y2, float z2) noexcept;
    static float vec3Magnitude(float x, float y, float z) noexcept;
    static float rayleighPhase(float cosTheta) noexcept;
    static float airDensity(float pressureKpa, float tempC) noexcept;
    static float coulombFriction(float normalForce, float muK, float vel, float minVel) noexcept;
    static std::int32_t mulberry32(std::int32_t state) noexcept;
};

} // namespace Gemini::Science

#endif // OPOSSUM_WASM_KERNEL_HPP

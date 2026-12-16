/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - 4x4 Homogeneous Bone Skinning Kernel (C++)
 */

#ifndef OPOSSUM_BONE_SIMD_KERNEL_HPP
#define OPOSSUM_BONE_SIMD_KERNEL_HPP

#include <cstddef>

namespace OpossumRide::Visuals {

inline void transform_vertices_4x4(const float* in_xyzw, float* out_xyzw, std::size_t float_count, const float m[16]) {
    if (!in_xyzw || !out_xyzw) return;
    for (std::size_t i = 0; i + 3 < float_count; i += 4) {
        const float x = in_xyzw[i];
        const float y = in_xyzw[i + 1];
        const float z = in_xyzw[i + 2];
        const float w = in_xyzw[i + 3];
        out_xyzw[i]     = m[0] * x + m[4] * y + m[8]  * z + m[12] * w;
        out_xyzw[i + 1] = m[1] * x + m[5] * y + m[9]  * z + m[13] * w;
        out_xyzw[i + 2] = m[2] * x + m[6] * y + m[10] * z + m[14] * w;
        out_xyzw[i + 3] = m[3] * x + m[7] * y + m[11] * z + m[15] * w;
    }
}

} // namespace OpossumRide::Visuals

#endif

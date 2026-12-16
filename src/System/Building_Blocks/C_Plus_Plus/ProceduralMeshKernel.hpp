/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Procedural 3D Triangle Mesh Kernel (C++)
 */

#ifndef OPOSSUM_PROCEDURAL_MESH_KERNEL_HPP
#define OPOSSUM_PROCEDURAL_MESH_KERNEL_HPP

#include <cmath>
#include <cstddef>

namespace OpossumRide::BuildingBlocks {

inline void compute_triangle_normals(const float* verts, float* normals, std::size_t float_count) {
    if (!verts || !normals) return;
    for (std::size_t i = 0; i + 8 < float_count; i += 9) {
        const float ux = verts[i + 3] - verts[i];
        const float uy = verts[i + 4] - verts[i + 1];
        const float uz = verts[i + 5] - verts[i + 2];
        const float vx = verts[i + 6] - verts[i];
        const float vy = verts[i + 7] - verts[i + 1];
        const float vz = verts[i + 8] - verts[i + 2];
        const float nx = uy * vz - uz * vy;
        const float ny = uz * vx - ux * vz;
        const float nz = ux * vy - uy * vx;
        const float len = std::sqrt(nx * nx + ny * ny + nz * nz);
        const float inv = len > 1e-6f ? (1.0f / len) : 1.0f;
        for (std::size_t k = 0; k < 9; k += 3) {
            normals[i + k] = nx * inv;
            normals[i + k + 1] = ny * inv;
            normals[i + k + 2] = nz * inv;
        }
    }
}

} // namespace OpossumRide::BuildingBlocks

#endif

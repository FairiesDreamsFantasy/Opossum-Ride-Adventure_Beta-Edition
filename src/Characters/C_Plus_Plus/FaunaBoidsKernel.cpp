/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Master Fauna Flocking & Herd Dynamics Implementation (C++)
 */

#include "FaunaBoidsKernel.hpp"

namespace OpossumRide::Characters {

BoidVec3 compute_separation(const FaunaKinematicBody& entity, const FaunaKinematicBody* neighbors, std::size_t count, double desiredDistance) {
    BoidVec3 steer{0.0, 0.0, 0.0};
    if (!neighbors || count == 0 || desiredDistance <= 0.0) return steer;

    std::size_t matches = 0;
    for (std::size_t i = 0; i < count; ++i) {
        if (neighbors[i].id == entity.id) continue;
        const double dx = entity.position.x - neighbors[i].position.x;
        const double dy = entity.position.y - neighbors[i].position.y;
        const double dz = entity.position.z - neighbors[i].position.z;
        const double dist = std::sqrt(dx * dx + dy * dy + dz * dz);
        if (dist > 1e-6 && dist < desiredDistance) {
            steer.x += dx / dist;
            steer.y += dy / dist;
            steer.z += dz / dist;
            ++matches;
        }
    }

    if (matches > 0) {
        steer.x /= static_cast<double>(matches);
        steer.y /= static_cast<double>(matches);
        steer.z /= static_cast<double>(matches);
    }
    return steer;
}

BoidVec3 compute_alignment(const FaunaKinematicBody& entity, const FaunaKinematicBody* neighbors, std::size_t count) {
    BoidVec3 avg{0.0, 0.0, 0.0};
    if (!neighbors || count == 0) return avg;

    std::size_t matches = 0;
    for (std::size_t i = 0; i < count; ++i) {
        if (neighbors[i].id == entity.id) continue;
        avg.x += neighbors[i].velocity.x;
        avg.y += neighbors[i].velocity.y;
        avg.z += neighbors[i].velocity.z;
        ++matches;
    }

    if (matches > 0) {
        avg.x /= static_cast<double>(matches);
        avg.y /= static_cast<double>(matches);
        avg.z /= static_cast<double>(matches);
    }
    return avg;
}

BoidVec3 compute_cohesion(const FaunaKinematicBody& entity, const FaunaKinematicBody* neighbors, std::size_t count) {
    BoidVec3 center{0.0, 0.0, 0.0};
    if (!neighbors || count == 0) return center;

    std::size_t matches = 0;
    for (std::size_t i = 0; i < count; ++i) {
        if (neighbors[i].id == entity.id) continue;
        center.x += neighbors[i].position.x;
        center.y += neighbors[i].position.y;
        center.z += neighbors[i].position.z;
        ++matches;
    }

    if (matches > 0) {
        center.x = (center.x / static_cast<double>(matches)) - entity.position.x;
        center.y = (center.y / static_cast<double>(matches)) - entity.position.y;
        center.z = (center.z / static_cast<double>(matches)) - entity.position.z;
    }
    return center;
}

} // namespace OpossumRide::Characters

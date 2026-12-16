/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Opossum Ride Adventure - Master Fauna Flocking & Herd Dynamics Kernel (C++)
 * Implements Craig Reynolds Separation, Alignment, and Cohesion vectors in O(N^2) spatial sweeps.
 */

#ifndef OPOSSUM_FAUNA_BOIDS_KERNEL_HPP
#define OPOSSUM_FAUNA_BOIDS_KERNEL_HPP

#include <cmath>
#include <cstddef>

namespace OpossumRide::Characters {

struct BoidVec3 {
    double x;
    double y;
    double z;
};

struct FaunaKinematicBody {
    int id;
    BoidVec3 position;
    BoidVec3 velocity;
    double massKg;
};

BoidVec3 compute_separation(const FaunaKinematicBody& entity, const FaunaKinematicBody* neighbors, std::size_t count, double desiredDistance);
BoidVec3 compute_alignment(const FaunaKinematicBody& entity, const FaunaKinematicBody* neighbors, std::size_t count);
BoidVec3 compute_cohesion(const FaunaKinematicBody& entity, const FaunaKinematicBody* neighbors, std::size_t count);

} // namespace OpossumRide::Characters

#endif // OPOSSUM_FAUNA_BOIDS_KERNEL_HPP

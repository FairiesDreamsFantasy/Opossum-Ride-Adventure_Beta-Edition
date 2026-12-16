// @license
// SPDX-License-Identifier: Apache-2.0
//! Opossum Ride Adventure - Rust Scientific Kernel
//! Edition 2021 Implementation

use std::f32::consts::PI;

pub struct ScientificKernel;

impl ScientificKernel {
    #[inline(always)]
    pub fn sabine_rt60(volume: f32, surface_area: f32, absorption_alpha: f32) -> f32 {
        let denom = surface_area * absorption_alpha;
        if denom <= 1e-5 {
            0.0
        } else {
            (0.161 * volume) / denom
        }
    }

    #[inline(always)]
    pub fn helmholtz_resonance(speed_of_sound: f32, neck_area: f32, volume: f32, neck_length: f32) -> f32 {
        let denom = volume * neck_length;
        if denom <= 0.0 {
            0.0
        } else {
            (speed_of_sound / (2.0 * PI)) * (neck_area / denom).sqrt()
        }
    }

    #[inline(always)]
    pub fn fast_inv_sqrt(x: f32) -> f32 {
        if x <= 0.0 {
            0.0
        } else {
            1.0 / x.sqrt()
        }
    }

    #[inline(always)]
    pub fn rk4_step(pos: f32, vel: f32, accel: f32, dt: f32) -> f32 {
        pos + vel * dt + 0.5 * accel * dt * dt
    }

    #[inline(always)]
    pub fn vec3_dot(x1: f32, y1: f32, z1: f32, x2: f32, y2: f32, z2: f32) -> f32 {
        x1 * x2 + y1 * y2 + z1 * z2
    }

    #[inline(always)]
    pub fn vec3_magnitude(x: f32, y: f32, z: f32) -> f32 {
        (x * x + y * y + z * z).sqrt()
    }

    #[inline(always)]
    pub fn rayleigh_phase(cos_theta: f32) -> f32 {
        (3.0 / (16.0 * PI)) * (1.0 + cos_theta * cos_theta)
    }

    #[inline(always)]
    pub fn air_density(pressure_kpa: f32, temp_c: f32) -> f32 {
        let t_kelvin = temp_c + 273.15;
        (pressure_kpa * 1000.0) / (287.058 * t_kelvin)
    }

    #[inline(always)]
    pub fn coulomb_friction(normal_force: f32, mu_k: f32, _vel: f32, _min_vel: f32) -> f32 {
        normal_force * mu_k
    }

    #[inline(always)]
    pub fn mulberry32(state: i32) -> i32 {
        (((state as u32 ^ 1234567) * 65537) & 0xFFFFFFFF) as i32
    }
}

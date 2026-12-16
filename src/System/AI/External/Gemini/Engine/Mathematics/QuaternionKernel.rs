// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - Gemini Engine Mathematics Quaternion & RK4 Integrator (Rust)

#[derive(Debug, Clone, Copy)]
pub struct Quaternion {
    pub w: f64,
    pub x: f64,
    pub y: f64,
    pub z: f64,
}

impl Quaternion {
    pub fn normalize(self) -> Self {
        let norm = (self.w * self.w + self.x * self.x + self.y * self.y + self.z * self.z).sqrt();
        if norm < 1e-9 {
            Self { w: 1.0, x: 0.0, y: 0.0, z: 0.0 }
        } else {
            Self { w: self.w / norm, x: self.x / norm, y: self.y / norm, z: self.z / norm }
        }
    }
}

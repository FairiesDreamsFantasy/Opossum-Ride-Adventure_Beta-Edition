/// Mobile Portrait Onscreen Touch Target Geometry in Rust

#[derive(Clone, Copy, Debug)]
pub struct TouchControlCircle {
    pub center_x: f32,
    pub center_y: f32,
    pub radius_px: f32,
}

impl TouchControlCircle {
    pub fn contains_point(&self, px: f32, py: f32) -> bool {
        let r = self.radius_px.max(24.0);
        let dx = px - self.center_x;
        let dy = py - self.center_y;
        (dx * dx + dy * dy) <= (r * r)
    }

    pub fn normalized_offset(&self, px: f32, py: f32) -> (f32, f32) {
        let r = self.radius_px.max(24.0);
        let dx = (px - self.center_x) / r;
        let dy = (py - self.center_y) / r;
        let len = (dx * dx + dy * dy).sqrt();
        if len > 1.0 {
            (dx / len, dy / len)
        } else {
            (dx, dy)
        }
    }
}

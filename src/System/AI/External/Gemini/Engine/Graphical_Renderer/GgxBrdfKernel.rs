/// Cook-Torrance GGX Microfacet NDF & Schlick Fresnel in Rust

pub fn distribution_ggx(n_dot_h: f64, roughness: f64) -> f64 {
    let a = roughness.clamp(0.04, 1.0) * roughness.clamp(0.04, 1.0);
    let a2 = a * a;
    let ndh = n_dot_h.max(0.0);
    let ndh2 = ndh * ndh;
    let denom = ndh2 * (a2 - 1.0) + 1.0;
    a2 / (std::f64::consts::PI * denom * denom).max(1e-9)
}

pub fn fresnel_schlick(cos_theta: f64, f0: f64) -> f64 {
    let clamped = cos_theta.clamp(0.0, 1.0);
    f0 + (1.0 - f0) * (1.0 - clamped).powi(5)
}

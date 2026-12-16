/// Horizontal SIMD-Friendly 4-Lane Dot Product in Rust

#[inline]
pub fn dot4_f64(a: [f64; 4], b: [f64; 4]) -> f64 {
    (a[0] * b[0] + a[1] * b[1]) + (a[2] * b[2] + a[3] * b[3])
}

#[inline]
pub fn axpy4_f64(alpha: f64, x: [f64; 4], y: [f64; 4]) -> [f64; 4] {
    [
        alpha * x[0] + y[0],
        alpha * x[1] + y[1],
        alpha * x[2] + y[2],
        alpha * x[3] + y[3],
    ]
}

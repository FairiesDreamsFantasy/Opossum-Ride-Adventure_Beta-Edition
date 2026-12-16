// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - Gemini VO & Live PCM RMS Envelope Normalizer (Rust)

pub fn compute_pcm_rms_dbfs(samples: &[f32]) -> f64 {
    if samples.is_empty() {
        return -96.0;
    }
    let mut sum_sq: f64 = 0.0;
    for &s in samples {
        let v = s as f64;
        sum_sq += v * v;
    }
    let rms = (sum_sq / (samples.len() as f64)).sqrt();
    if rms <= 1e-5 {
        -96.0
    } else {
        20.0 * rms.log10()
    }
}

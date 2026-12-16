;; SPDX-License-Identifier: Apache-2.0
;; Opossum Ride Adventure - Accessibility Speech Cadence Cooldown Gate (WebAssembly Text Format)

(module
  (func (export "is_narration_cooldown_elapsed")
    (param $now_ms f64) (param $last_spoken_ms f64) (param $cooldown_ms f64)
    (result i32)
    (f64.ge
      (f64.sub (local.get $now_ms) (local.get $last_spoken_ms))
      (local.get $cooldown_ms)
    )
  )
)

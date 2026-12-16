;; SPDX-License-Identifier: Apache-2.0
;; Opossum Ride Adventure - Gemini General Safe Fixed-Point Clamp (WebAssembly)

(module
  (func (export "clamp_f64")
    (param $val f64) (param $lo f64) (param $hi f64)
    (result f64)
    (if (result f64) (f64.lt (local.get $val) (local.get $lo))
      (then (local.get $lo))
      (else
        (if (result f64) (f64.gt (local.get $val) (local.get $hi))
          (then (local.get $hi))
          (else (local.get $val))
        )
      )
    )
  )
)

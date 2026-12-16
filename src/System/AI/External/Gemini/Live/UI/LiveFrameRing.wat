;; SPDX-License-Identifier: Apache-2.0
;; Opossum Ride Adventure - Gemini Live Audio Frame Ring Index (WebAssembly)

(module
  (func (export "advance_ring_index")
    (param $idx i32) (param $step i32) (param $capacity i32)
    (result i32)
    (if (result i32) (i32.le_s (local.get $capacity) (i32.const 0))
      (then (i32.const 0))
      (else (i32.rem_u (i32.add (local.get $idx) (local.get $step)) (local.get $capacity)))
    )
  )
)

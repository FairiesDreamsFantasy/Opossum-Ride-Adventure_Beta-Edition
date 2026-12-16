;; SPDX-License-Identifier: Apache-2.0
;; Opossum Ride Adventure - Non-Blocking DOM Batch Scheduler (WebAssembly Text Format)

(module
  (func (export "compute_frame_budget_nodes")
    (param $pending_nodes i32) (param $max_per_tick i32)
    (result i32)
    (if (result i32) (i32.le_s (local.get $pending_nodes) (i32.const 0))
      (then (i32.const 0))
      (else
        (if (result i32) (i32.lt_s (local.get $pending_nodes) (local.get $max_per_tick))
          (then (local.get $pending_nodes))
          (else (local.get $max_per_tick))
        )
      )
    )
  )
)

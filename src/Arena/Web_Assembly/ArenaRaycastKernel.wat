;; SPDX-License-Identifier: Apache-2.0
;; Opossum Ride Adventure - Arena Raycast & Ground Clamping Kernel (WebAssembly Text Format)

(module
  (func (export "clamp_ground_y")
    (param $y f64) (param $floor_y f64)
    (result f64)
    (if (result f64) (f64.lt (local.get $y) (local.get $floor_y))
      (then (local.get $floor_y))
      (else (local.get $y))
    )
  )

  (func (export "ray_plane_hit_t")
    (param $origin_y f64) (param $dir_y f64) (param $plane_y f64)
    (result f64)
    (if (result f64) (f64.lt (f64.abs (local.get $dir_y)) (f64.const 1e-6))
      (then (f64.const -1.0))
      (else (f64.div (f64.sub (local.get $plane_y) (local.get $origin_y)) (local.get $dir_y)))
    )
  )
)

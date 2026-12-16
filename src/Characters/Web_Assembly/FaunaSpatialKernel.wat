;; SPDX-License-Identifier: Apache-2.0
;; Opossum Ride Adventure - Fauna Spatial Proximity Accelerator (WebAssembly Text Format)

(module
  (func (export "distance_squared_3d")
    (param $x1 f64) (param $y1 f64) (param $z1 f64)
    (param $x2 f64) (param $y2 f64) (param $z2 f64)
    (result f64)
    (local $dx f64) (local $dy f64) (local $dz f64)
    (local.set $dx (f64.sub (local.get $x1) (local.get $x2)))
    (local.set $dy (f64.sub (local.get $y1) (local.get $y2)))
    (local.set $dz (f64.sub (local.get $z1) (local.get $z2)))
    (f64.add
      (f64.add (f64.mul (local.get $dx) (local.get $dx))
               (f64.mul (local.get $dy) (local.get $dy)))
      (f64.mul (local.get $dz) (local.get $dz))
    )
  )

  (func (export "within_awareness_radius")
    (param $px f64) (param $pz f64)
    (param $fx f64) (param $fz f64)
    (param $radius f64)
    (result i32)
    (local $dx f64) (local $dz f64)
    (local.set $dx (f64.sub (local.get $px) (local.get $fx)))
    (local.set $dz (f64.sub (local.get $pz) (local.get $fz)))
    (f64.le
      (f64.add (f64.mul (local.get $dx) (local.get $dx))
               (f64.mul (local.get $dz) (local.get $dz)))
      (f64.mul (local.get $radius) (local.get $radius))
    )
  )
)

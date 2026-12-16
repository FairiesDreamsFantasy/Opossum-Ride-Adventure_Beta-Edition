(module
  ;; Root WebAssembly vector 3D magnitude & smooth clamp exports
  (func $vec3_length (export "vec3_length") (param $x f64) (param $y f64) (param $z f64) (result f64)
    (f64.sqrt
      (f64.add
        (f64.add (f64.mul (local.get $x) (local.get $x)) (f64.mul (local.get $y) (local.get $y)))
        (f64.mul (local.get $z) (local.get $z))
      )
    )
  )

  (func $clamp_unit (export "clamp_unit") (param $v f64) (result f64)
    (f64.min (f64.const 1.0) (f64.max (f64.const 0.0) (local.get $v)))
  )
)

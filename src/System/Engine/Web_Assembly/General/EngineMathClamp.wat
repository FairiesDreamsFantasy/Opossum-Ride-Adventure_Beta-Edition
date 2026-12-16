(module
  ;; Fast IEEE-754 f64 clamp and linear blend exported from WebAssembly
  (func $clamp_f64 (export "clamp_f64") (param $x f64) (param $lo f64) (param $hi f64) (result f64)
    (f64.min (local.get $hi) (f64.max (local.get $lo) (local.get $x)))
  )

  (func $lerp_f64 (export "lerp_f64") (param $a f64) (param $b f64) (param $t f64) (result f64)
    (local $tc f64)
    (local.set $tc (call $clamp_f64 (local.get $t) (f64.const 0.0) (f64.const 1.0)))
    (f64.add
      (local.get $a)
      (f64.mul (f64.sub (local.get $b) (local.get $a)) (local.get $tc))
    )
  )
)

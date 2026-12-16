(module
  ;; Deterministic [500, 2000] meter fence spacing generator in WebAssembly
  (func $fence_spacing_m (export "fence_spacing_m") (param $seed i32) (param $idx i32) (result f64)
    (local $mix i32)
    (local.set $mix
      (i32.xor
        (i32.mul (local.get $seed) (i32.const 1103515245))
        (i32.add (i32.mul (local.get $idx) (i32.const 2654435761)) (i32.const 12345))
      )
    )
    (local.set $mix (i32.and (i32.shr_u (local.get $mix) (i32.const 8)) (i32.const 16777215)))
    (f64.add
      (f64.const 500.0)
      (f64.mul
        (f64.div (f64.convert_i32_u (local.get $mix)) (f64.const 16777216.0))
        (f64.const 1500.0)
      )
    )
  )
)

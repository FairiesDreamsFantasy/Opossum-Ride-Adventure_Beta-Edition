(module
  ;; Compute mounted rider/opossum inertia ratio in WebAssembly
  (func $mounted_mass_ratio (export "mounted_mass_ratio") (param $rider_kg f64) (param $mount_kg f64) (result f64)
    (f64.div
      (f64.add (local.get $rider_kg) (local.get $mount_kg))
      (f64.max (f64.const 1.0) (local.get $mount_kg))
    )
  )
)

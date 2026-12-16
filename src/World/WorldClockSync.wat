(module
  ;; Planetary diurnal clock tick phase wrapped to [0, 1) in WebAssembly
  (func $solar_day_phase (export "solar_day_phase") (param $elapsed_s f64) (param $day_len_s f64) (result f64)
    (local $d f64)
    (local.set $d (f64.div (local.get $elapsed_s) (f64.max (f64.const 1.0) (local.get $day_len_s))))
    (f64.sub (local.get $d) (f64.floor (local.get $d)))
  )
)

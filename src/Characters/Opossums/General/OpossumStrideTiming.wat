(module
  ;; Quadruped stride cycle normalized phase in [0, 1)
  (func $stride_phase_norm (export "stride_phase_norm") (param $time_s f64) (param $freq_hz f64) (result f64)
    (local $cycles f64)
    (local.set $cycles (f64.mul (local.get $time_s) (f64.max (f64.const 0.1) (local.get $freq_hz))))
    (f64.sub (local.get $cycles) (f64.floor (local.get $cycles)))
  )
)

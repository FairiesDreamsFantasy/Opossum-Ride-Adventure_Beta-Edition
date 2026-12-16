(module
  ;; Quantized holographic voxel grid step alignment in WebAssembly
  (func $snap_voxel_coord (export "snap_voxel_coord") (param $coord f64) (param $voxel_m f64) (result f64)
    (local $step f64)
    (local.set $step (f64.max (f64.const 0.05) (local.get $voxel_m)))
    (f64.mul
      (f64.nearest (f64.div (local.get $coord) (local.get $step)))
      (local.get $step)
    )
  )
)

(module
  ;; Page progress percentage in basis points (0..10000)
  (func $chapter_progress_bps (export "chapter_progress_bps") (param $current i32) (param $total i32) (result i32)
    (if (result i32) (i32.le_s (local.get $total) (i32.const 0))
      (then (i32.const 0))
      (else
        (if (result i32) (i32.le_s (local.get $current) (i32.const 0))
          (then (i32.const 0))
          (else
            (if (result i32) (i32.ge_s (local.get $current) (local.get $total))
              (then (i32.const 10000))
              (else
                (i32.div_s
                  (i32.mul (local.get $current) (i32.const 10000))
                  (local.get $total)
                )
              )
            )
          )
        )
      )
    )
  )
)

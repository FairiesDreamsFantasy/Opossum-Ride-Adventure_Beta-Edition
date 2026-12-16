;; SPDX-License-Identifier: Apache-2.0
;; Opossum Ride Adventure - Gemini Procedural Generator Xorshift64* Kernel (WebAssembly)

(module
  (func (export "xorshift64_next") (param $state i64) (result i64)
    (local $x i64)
    (local.set $x (local.get $state))
    (local.set $x (i64.xor (local.get $x) (i64.shr_u (local.get $x) (i64.const 12))))
    (local.set $x (i64.xor (local.get $x) (i64.shl (local.get $x) (i64.const 25))))
    (local.set $x (i64.xor (local.get $x) (i64.shr_u (local.get $x) (i64.const 27))))
    (i64.mul (local.get $x) (i64.const 2685821657736338717))
  )
)

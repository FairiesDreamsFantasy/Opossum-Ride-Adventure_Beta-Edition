(module
  ;; Type definitions
  (type $t_f32_3 (func (param f32 f32 f32) (result f32)))
  (type $t_f32_4 (func (param f32 f32 f32 f32) (result f32)))
  (type $t_f32_1 (func (param f32) (result f32)))
  (type $t_f32_6 (func (param f32 f32 f32 f32 f32 f32) (result f32)))
  (type $t_f32_2 (func (param f32 f32) (result f32)))
  (type $t_i32_1 (func (param i32) (result i32)))

  ;; 0: sabine_rt60 (V, S, alpha) -> 0.161 * V / (S * alpha)
  (func $sabine_rt60 (type $t_f32_3) (param $v f32) (param $s f32) (param $alpha f32) (result f32)
    local.get $v
    f32.const 0.161
    f32.mul
    local.get $s
    local.get $alpha
    f32.mul
    f32.div
  )

  ;; 1: helmholtz_resonance (c, A, V, L) -> (c / (2*pi)) * sqrt(A / (V * L))
  (func $helmholtz_resonance (type $t_f32_4) (param $c f32) (param $a f32) (param $v f32) (param $l f32) (result f32)
    local.get $c
    f32.const 0.15915494 ;; 1.0 / (2 * PI)
    f32.mul
    local.get $a
    local.get $v
    local.get $l
    f32.mul
    f32.div
    f32.sqrt
    f32.mul
  )

  ;; 2: fast_inv_sqrt (x) -> 1.0 / sqrt(x)
  (func $fast_inv_sqrt (type $t_f32_1) (param $x f32) (result f32)
    f32.const 1.0
    local.get $x
    f32.sqrt
    f32.div
  )

  ;; 3: rk4_step (pos, vel, accel, dt) -> pos + vel * dt + 0.5 * accel * dt * dt
  (func $rk4_step (type $t_f32_4) (param $pos f32) (param $vel f32) (param $accel f32) (param $dt f32) (result f32)
    local.get $pos
    local.get $vel
    local.get $dt
    f32.mul
    f32.add
    f32.const 0.5
    local.get $accel
    f32.mul
    local.get $dt
    local.get $dt
    f32.mul
    f32.mul
    f32.add
  )

  ;; 4: vec3_dot (x1, y1, z1, x2, y2, z2) -> x1*x2 + y1*y2 + z1*z2
  (func $vec3_dot (type $t_f32_6) (param $x1 f32) (param $y1 f32) (param $z1 f32) (param $x2 f32) (param $y2 f32) (param $z2 f32) (result f32)
    local.get $x1
    local.get $x2
    f32.mul
    local.get $y1
    local.get $y2
    f32.mul
    f32.add
    local.get $z1
    local.get $z2
    f32.mul
    f32.add
  )

  ;; 5: vec3_magnitude (x, y, z) -> sqrt(x*x + y*y + z*z)
  (func $vec3_magnitude (type $t_f32_3) (param $x f32) (param $y f32) (param $z f32) (result f32)
    local.get $x
    local.get $x
    f32.mul
    local.get $y
    local.get $y
    f32.mul
    f32.add
    local.get $z
    local.get $z
    f32.mul
    f32.add
    f32.sqrt
  )

  ;; 6: rayleigh_phase (cos_theta) -> (3.0 / (16.0 * PI)) * (1.0 + cos_theta * cos_theta)
  (func $rayleigh_phase (type $t_f32_1) (param $cos_theta f32) (result f32)
    f32.const 0.05968310 ;; 3 / (16 * PI)
    f32.const 1.0
    local.get $cos_theta
    local.get $cos_theta
    f32.mul
    f32.add
    f32.mul
  )

  ;; 7: air_density (p_kpa, temp_c) -> (p_kpa * 1000.0) / (287.058 * (temp_c + 273.15))
  (func $air_density (type $t_f32_2) (param $p_kpa f32) (param $temp_c f32) (result f32)
    local.get $p_kpa
    f32.const 1000.0
    f32.mul
    f32.const 287.058
    local.get $temp_c
    f32.const 273.15
    f32.add
    f32.mul
    f32.div
  )

  ;; 8: coulomb_friction (Fn, mu, vel, min_vel) -> Fn * mu
  (func $coulomb_friction (type $t_f32_4) (param $fn f32) (param $mu f32) (param $vel f32) (param $min_vel f32) (result f32)
    local.get $fn
    local.get $mu
    f32.mul
  )

  ;; 9: mulberry32 (state) -> (state ^ 1234567) * 65537
  (func $mulberry32 (type $t_i32_1) (param $state i32) (result i32)
    local.get $state
    i32.const 1234567
    i32.xor
    i32.const 65537
    i32.mul
  )

  ;; Exports
  (export "sabine_rt60" (func $sabine_rt60))
  (export "helmholtz_resonance" (func $helmholtz_resonance))
  (export "fast_inv_sqrt" (func $fast_inv_sqrt))
  (export "rk4_step" (func $rk4_step))
  (export "vec3_dot" (func $vec3_dot))
  (export "vec3_magnitude" (func $vec3_magnitude))
  (export "rayleigh_phase" (func $rayleigh_phase))
  (export "air_density" (func $air_density))
  (export "coulomb_friction" (func $coulomb_friction))
  (export "mulberry32" (func $mulberry32))
)

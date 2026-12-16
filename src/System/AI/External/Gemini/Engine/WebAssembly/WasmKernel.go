// @license
// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - Go Scientific Kernel Implementation
// Go 1.18+ Specification

package webassembly

import (
	"math"
)

const PiConst float32 = 3.14159265

type ScientificKernel struct{}

func (k *ScientificKernel) SabineRt60(volume, surfaceArea, absorptionAlpha float32) float32 {
	denom := surfaceArea * absorptionAlpha
	if denom <= 0.00001 {
		return 0.0
	}
	return (0.161 * volume) / denom
}

func (k *ScientificKernel) HelmholtzResonance(speedOfSound, neckArea, volume, neckLength float32) float32 {
	denom := volume * neckLength
	if denom <= 0.0 {
		return 0.0
	}
	return (speedOfSound / (2.0 * PiConst)) * float32(math.Sqrt(float64(neckArea/denom)))
}

func (k *ScientificKernel) FastInvSqrt(x float32) float32 {
	if x <= 0.0 {
		return 0.0
	}
	return 1.0 / float32(math.Sqrt(float64(x)))
}

func (k *ScientificKernel) Rk4Step(pos, vel, accel, dt float32) float32 {
	return pos + vel*dt + 0.5*accel*dt*dt
}

func (k *ScientificKernel) Vec3Dot(x1, y1, z1, x2, y2, z2 float32) float32 {
	return x1*x2 + y1*y2 + z1*z2
}

func (k *ScientificKernel) Vec3Magnitude(x, y, z float32) float32 {
	return float32(math.Sqrt(float64(x*x + y*y + z*z)))
}

func (k *ScientificKernel) RayleighPhase(cosTheta float32) float32 {
	return (3.0 / (16.0 * PiConst)) * (1.0 + cosTheta*cosTheta)
}

func (k *ScientificKernel) AirDensity(pressureKpa, tempC float32) float32 {
	tKelvin := tempC + 273.15
	return (pressureKpa * 1000.0) / (287.058 * tKelvin)
}

func (k *ScientificKernel) CoulombFriction(normalForce, muK, vel, minVel float32) float32 {
	return normalForce * muK
}

func (k *ScientificKernel) Mulberry32(state int32) int32 {
	return int32((uint32(state^1234567) * 65537) & 0xFFFFFFFF)
}

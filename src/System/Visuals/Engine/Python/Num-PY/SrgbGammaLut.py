"""Quantized 8-bit sRGB <-> linear RGB lookup tables."""

from typing import List


def build_srgb_to_linear_lut() -> List[float]:
    lut: List[float] = []
    for i in range(256):
        s = i / 255.0
        lut.append(s / 12.92 if s <= 0.04045 else ((s + 0.055) / 1.055) ** 2.4)
    return lut


def linear_to_srgb_byte(linear: float) -> int:
    v = min(1.0, max(0.0, linear))
    srgb = 12.92 * v if v <= 0.0031308 else 1.055 * (v ** (1.0 / 2.4)) - 0.055
    return int(round(srgb * 255.0))

"""Shannon Entropy & Fisher-Yates Unbiased Permutation Validator."""

import math
from collections import Counter
from typing import Sequence


def shannon_entropy_bits(symbols: Sequence[int]) -> float:
    n = len(symbols)
    if n == 0:
        return 0.0
    counts = Counter(symbols)
    entropy = 0.0
    for c in counts.values():
        p = c / float(n)
        entropy -= p * math.log2(p)
    return entropy

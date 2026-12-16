"""
SPDX-License-Identifier: Apache-2.0
Opossum Ride Adventure - Boot Matrix Topological Order Verifier (Python)
"""

from typing import Dict, List


def verify_boot_topological_order(dependencies: Dict[str, List[str]], boot_sequence: List[str]) -> bool:
    seen = set()
    for module in boot_sequence:
        for req in dependencies.get(module, []):
            if req not in seen:
                return False
        seen.add(module)
    return True

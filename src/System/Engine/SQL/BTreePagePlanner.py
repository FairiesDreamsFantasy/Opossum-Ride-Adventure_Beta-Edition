"""B-Tree page fanout and height calculator for local SQL storage."""

import math


def btree_max_keys_per_node(page_bytes: int, key_bytes: int, child_ptr_bytes: int = 8) -> int:
    usable = max(64, page_bytes - 64)
    entry_size = max(8, key_bytes + child_ptr_bytes)
    return max(2, usable // entry_size)


def estimate_btree_height(num_rows: int, fanout: int) -> int:
    if num_rows <= 1:
        return 1
    f = max(2, fanout)
    return max(1, math.ceil(math.log(num_rows, f)))

"""Relational algebra join cardinality & selectivity estimator."""


def estimate_equijoin_rows(
    left_rows: int,
    right_rows: int,
    left_ndv: int,
    right_ndv: int,
) -> float:
    l_rows = max(0, left_rows)
    r_rows = max(0, right_rows)
    denom = max(1, max(left_ndv, right_ndv))
    return (l_rows * r_rows) / float(denom)

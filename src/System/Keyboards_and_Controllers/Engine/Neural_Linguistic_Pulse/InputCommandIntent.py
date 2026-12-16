"""Command phrase Jaccard token similarity intent scorer."""


def token_jaccard_similarity(query: str, canonical: str) -> float:
    q_tokens = {tok.strip(".,!?").lower() for tok in query.split() if tok.strip(".,!?")}
    c_tokens = {tok.strip(".,!?").lower() for tok in canonical.split() if tok.strip(".,!?")}
    if not q_tokens or not c_tokens:
        return 0.0
    inter = len(q_tokens & c_tokens)
    union = len(q_tokens | c_tokens)
    return inter / float(union)

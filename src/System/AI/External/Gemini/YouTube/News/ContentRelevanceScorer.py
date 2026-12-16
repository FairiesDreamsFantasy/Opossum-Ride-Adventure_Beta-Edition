"""
SPDX-License-Identifier: Apache-2.0
Opossum Ride Adventure - Gemini YouTube, Play, Chat, GMail & Blogger Stream Scorer (Python)
"""


def compute_content_relevance_score(keyword_hits: int, total_tokens: int, safety_clean: bool) -> float:
    if not safety_clean or total_tokens <= 0:
        return 0.0
    tf = keyword_hits / max(1, total_tokens)
    return round(min(1.0, tf * 4.5), 4)

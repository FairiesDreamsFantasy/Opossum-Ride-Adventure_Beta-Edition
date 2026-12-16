"""GMail MIME header folding and thread priority scoring."""

from dataclasses import dataclass
from typing import List


@dataclass(frozen=True)
class EnvelopeSummary:
    sender: str
    subject: str
    thread_depth: int
    has_attachments: bool


def fold_header_line(name: str, value: str, max_octets: int = 76) -> str:
    prefix = f"{name.strip()}: "
    words = value.strip().split()
    if not words:
        return prefix.rstrip()
    lines: List[str] = []
    current = prefix + words[0]
    for word in words[1:]:
        candidate = f"{current} {word}"
        if len(candidate.encode("utf-8")) <= max_octets:
            current = candidate
        else:
            lines.append(current)
            current = f" {word}"
    lines.append(current)
    return "\r\n".join(lines)


def compute_thread_urgency(env: EnvelopeSummary) -> float:
    score = 0.25 + min(env.thread_depth, 10) * 0.05
    if env.has_attachments:
        score += 0.15
    lower_sub = env.subject.lower()
    if "urgent" in lower_sub or "action required" in lower_sub:
        score += 0.35
    return min(1.0, max(0.0, score))

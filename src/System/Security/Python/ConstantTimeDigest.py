"""Constant-time HMAC-SHA256 digest generator and verifier."""

import hashlib
import hmac


def sign_payload_sha256(secret_bytes: bytes, payload_bytes: bytes) -> str:
    return hmac.new(secret_bytes, payload_bytes, hashlib.sha256).hexdigest()


def verify_payload_sha256(secret_bytes: bytes, payload_bytes: bytes, expected_hex: str) -> bool:
    computed = sign_payload_sha256(secret_bytes, payload_bytes)
    return hmac.compare_digest(computed, expected_hex.strip().lower())

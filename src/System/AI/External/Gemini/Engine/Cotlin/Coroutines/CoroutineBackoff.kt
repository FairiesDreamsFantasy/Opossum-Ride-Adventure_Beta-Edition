package gemini.engine.cotlin.coroutines

data class BackoffJitter(val attempt: Int, val baseMs: Long, val capMs: Long) {
    fun delayMillis(): Long {
        val exp = (attempt.coerceIn(0, 20))
        val raw = baseMs shl exp
        return raw.coerceAtMost(capMs).coerceAtLeast(baseMs)
    }
}

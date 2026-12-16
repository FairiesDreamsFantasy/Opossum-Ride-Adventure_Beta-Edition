package system.engine.cotlin

object EngineRateSmoother {
    fun exponentialMovingAvg(prev: Double, sample: Double, alpha: Double): Double {
        val a = alpha.coerceIn(0.0, 1.0)
        return prev + a * (sample - prev)
    }
}

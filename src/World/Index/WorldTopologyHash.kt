package world.index

object WorldTopologyHash {
    fun fnv1aKey(worldId: Int, levelId: Int): Long {
        var h = -3750763034362895579L // 0xcbf29ce484222325
        val prime = 1099511628211L
        val parts = intArrayOf(worldId, levelId)
        for (p in parts) {
            for (s in 0..24 step 8) {
                h = h xor ((p shr s) and 0xff).toLong()
                h *= prime
            }
        }
        return h
    }
}

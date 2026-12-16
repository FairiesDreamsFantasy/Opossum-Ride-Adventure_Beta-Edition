package opossum.root

data class BootIntegritySnapshot(
    val version: String,
    val worldId: Int,
    val levelId: Int,
    val opossumId: String
) {
    fun isBootValid(): Boolean =
        version.isNotBlank() && worldId in 1..4 && levelId >= 0 && opossumId.isNotBlank()
}

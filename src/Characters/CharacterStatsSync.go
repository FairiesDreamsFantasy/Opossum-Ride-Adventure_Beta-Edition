package characters

type RosterMetrics struct {
	SacredJillCount   int
	CompactJackCount  int
	RiderCount        int
}

func VerifySacredFleetBalance(m RosterMetrics) bool {
	return m.SacredJillCount == 24 && m.CompactJackCount == 8 && m.RiderCount == 8
}

package arena

type SurfaceTransition struct {
	FromSurface string
	ToSurface   string
	DistanceM   float64
	SpeedMps    float64
}

func FilterSignificantTransitions(events []SurfaceTransition, minDeltaM float64) []SurfaceTransition {
	out := make([]SurfaceTransition, 0, len(events))
	lastDist := -minDeltaM - 1.0
	for _, ev := range events {
		if ev.FromSurface != ev.ToSurface && (ev.DistanceM-lastDist) >= minDeltaM {
			out = append(out, ev)
			lastDist = ev.DistanceM
		}
	}
	return out
}

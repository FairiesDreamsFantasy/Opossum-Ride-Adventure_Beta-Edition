package main

type FrameLatencySummary struct {
	Samples int
	MeanMs  float64
	MaxMs   float64
}

func SummarizeLatencies(durationsMs []float64) FrameLatencySummary {
	if len(durationsMs) == 0 {
		return FrameLatencySummary{}
	}
	sum := 0.0
	maxVal := durationsMs[0]
	for _, d := range durationsMs {
		sum += d
		if d > maxVal {
			maxVal = d
		}
	}
	return FrameLatencySummary{
		Samples: len(durationsMs),
		MeanMs:  sum / float64(len(durationsMs)),
		MaxMs:   maxVal,
	}
}

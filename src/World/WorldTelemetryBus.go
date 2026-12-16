package world

type WorldTransition struct {
	FromWorld int
	FromLevel int
	ToWorld   int
	ToLevel   int
}

func IsValidWorldUnlock(t WorldTransition) bool {
	if t.FromWorld == 1 && t.FromLevel == 40 && t.ToWorld == 2 && t.ToLevel == 0 {
		return true
	}
	if t.FromWorld == 2 && t.FromLevel == 0 && t.ToWorld == 2 && t.ToLevel == 1 {
		return true
	}
	return t.ToWorld == t.FromWorld && t.ToLevel == t.FromLevel+1
}

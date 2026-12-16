package enginego

import "sync/atomic"

type LockFreeCounter struct {
	value atomic.Int64
}

func (c *LockFreeCounter) Increment(delta int64) int64 {
	return c.value.Add(delta)
}

func (c *LockFreeCounter) Snapshot() int64 {
	return c.value.Load()
}

// @license
// SPDX-License-Identifier: Apache-2.0
// Opossum Ride Adventure - Go Parallel Task Orchestration Engine
// Target: Go 1.18+ Specification

package geminigo

import (
	"context"
	"fmt"
	"sync"
	"time"
)

type Task struct {
	ID      string
	Payload string
}

type TaskResult struct {
	TaskID    string
	Result    string
	Err       error
	ElapsedMs int64
}

// ParallelOrchestrator implements the Fan-Out / Fan-In concurrency pattern.
type ParallelOrchestrator struct {
	concurrencyLimit int
}

func NewParallelOrchestrator(concurrency int) *ParallelOrchestrator {
	if concurrency <= 0 {
		concurrency = 4
	}
	return &ParallelOrchestrator{concurrencyLimit: concurrency}
}

func (o *ParallelOrchestrator) ExecuteParallel(ctx context.Context, tasks []Task) []TaskResult {
	taskChan := make(chan Task, len(tasks))
	resultChan := make(chan TaskResult, len(tasks))

	var wg sync.WaitGroup

	// Spawn worker pool (Fan-out)
	for i := 0; i < o.concurrencyLimit; i++ {
		wg.Add(1)
		go func(workerID int) {
			defer wg.Done()
			for {
				select {
				case <-ctx.Done():
					return
				case t, ok := <-taskChan:
					if !ok {
						return
					}
					start := time.Now()
					// Process task
					res := TaskResult{
						TaskID:    t.ID,
						Result:    fmt.Sprintf("Worker-%d processed %s", workerID, t.Payload),
						Err:       nil,
						ElapsedMs: time.Since(start).Milliseconds(),
					}
					resultChan <- res
				}
			}
		}(i)
	}

	// Enqueue tasks
	for _, t := range tasks {
		taskChan <- t
	}
	close(taskChan)

	// Wait for workers to complete
	wg.Wait()
	close(resultChan)

	// Collect results (Fan-in)
	var results []TaskResult
	for r := range resultChan {
		results = append(results, r)
	}
	return results
}

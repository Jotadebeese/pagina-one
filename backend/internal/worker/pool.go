package worker

import (
	"context"
	"log"
)

type JobType string

const (
	JobCompilePDF JobType = "compile_pdf"
	JobSendEmail  JobType = "send_email"
)

type Job struct {
	Type      JobType
	InvoiceID string
}

// Pool manages a fixed number of background worker goroutines reading from a buffered channel.
type Pool struct {
	jobs    chan Job
	workers int
}

func NewPool(workers, bufferSize int) *Pool {
	return &Pool{
		jobs:    make(chan Job, bufferSize),
		workers: workers,
	}
}

func (p *Pool) Start(ctx context.Context) {
	for i := range p.workers {
		go p.runWorker(ctx, i+1)
	}
}

func (p *Pool) Enqueue(job Job) bool {
	select {
	case p.jobs <- job:
		return true
	default:
		return false
	}
}

func (p *Pool) runWorker(ctx context.Context, id int) {
	for {
		select {
		case <-ctx.Done():
			return
		case job := <-p.jobs:
			log.Printf("[worker-%d] processing job=%s invoice=%s", id, job.Type, job.InvoiceID)
		}
	}
}

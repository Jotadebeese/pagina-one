package db

import "context"

// Store wraps database queries and provides atomic transaction execution
// for multi-step ledger operations (e.g., locking time entries when issuing an invoice).
type Store struct {
	// Pool and sqlc *Queries will be wired here once pgx/v5 is connected.
}

func NewStore() *Store {
	return &Store{}
}

func (s *Store) Ping(ctx context.Context) error {
	return nil
}

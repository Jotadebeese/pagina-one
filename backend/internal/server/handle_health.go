package server

import (
	"net/http"
	"time"
)

type HealthResponse struct {
	Status    string    `json:"status"`
	Service   string    `json:"service"`
	Timestamp time.Time `json:"timestamp"`
	Version   string    `json:"version"`
}

func (s *Server) handleHealth(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, HealthResponse{
		Status:    "ok",
		Service:   "pagina-backend",
		Timestamp: time.Now().UTC(),
		Version:   "2.0.0",
	})
}

func (s *Server) handleInfo(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]string{
		"name":        "Pagina Invoicing API",
		"runtime":     "Go 1.22+ net/http",
		"environment": s.cfg.Environment,
		"status":      "operational",
	})
}

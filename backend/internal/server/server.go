package server

import (
	"net/http"

	"pagina-backend/internal/config"
)

type Server struct {
	cfg config.Config
	mux *http.ServeMux
}

func New(cfg config.Config) *Server {
	s := &Server{
		cfg: cfg,
		mux: http.NewServeMux(),
	}
	s.registerRoutes()
	return s
}

func (s *Server) Handler() http.Handler {
	return s.withMiddleware(s.mux)
}

func (s *Server) registerRoutes() {
	// Health & Diagnostics
	s.mux.HandleFunc("GET /health", s.handleHealth)
	s.mux.HandleFunc("GET /api/v1/info", s.handleInfo)

	// Clients Domain
	s.mux.HandleFunc("GET /api/v1/clients", s.handleListClients)
	s.mux.HandleFunc("POST /api/v1/clients", s.handleCreateClient)

	// Time Entries Domain
	s.mux.HandleFunc("GET /api/v1/time-entries", s.handleListTimeEntries)
	s.mux.HandleFunc("POST /api/v1/time-entries", s.handleCreateTimeEntry)
	s.mux.HandleFunc("DELETE /api/v1/time-entries/{id}", s.handleDeleteTimeEntry)

	// Invoices Domain
	s.mux.HandleFunc("GET /api/v1/invoices", s.handleListInvoices)
	s.mux.HandleFunc("POST /api/v1/invoices", s.handleCreateInvoice)
	s.mux.HandleFunc("PATCH /api/v1/invoices/{id}/status", s.handleUpdateInvoiceStatus)
}

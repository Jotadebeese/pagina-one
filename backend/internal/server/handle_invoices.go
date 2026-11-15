package server

import "net/http"

func (s *Server) handleListInvoices(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]any{
		"data": []any{},
	})
}

func (s *Server) handleCreateInvoice(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusCreated, map[string]string{
		"status": "created",
	})
}

func (s *Server) handleUpdateInvoiceStatus(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if id == "" {
		writeError(w, http.StatusBadRequest, "missing invoice id")
		return
	}
	writeJSON(w, http.StatusOK, map[string]string{
		"id":     id,
		"status": "updated",
	})
}

package pdf

import "context"

type InvoicePayload struct {
	InvoiceNumber string
	ClientName    string
	TotalAmount   float64
	Currency      string
}

// GenerateInvoicePDF compiles an immutable PDF document from an invoice record.
func GenerateInvoicePDF(ctx context.Context, payload InvoicePayload) ([]byte, error) {
	return []byte{}, nil
}

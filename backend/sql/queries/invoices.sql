-- name: ListInvoicesByUser :many
SELECT * FROM invoices
WHERE user_id = $1
ORDER BY issue_date DESC, created_at DESC;

-- name: GetInvoiceByID :one
SELECT * FROM invoices
WHERE id = $1 AND user_id = $2;

-- name: CreateInvoice :one
INSERT INTO invoices (
    user_id, client_id, invoice_number, status, issue_date, due_date,
    period_start, period_end, currency, subtotal, tax_rate, tax_amount, total_amount, notes
) VALUES (
    $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14
)
RETURNING *;

-- name: UpdateInvoiceStatus :one
UPDATE invoices
SET status = $3
WHERE id = $1 AND user_id = $2
RETURNING *;

-- name: ListTimeEntriesByUser :many
SELECT * FROM time_entries
WHERE user_id = $1
ORDER BY date DESC, created_at DESC;

-- name: ListUnbilledTimeEntriesByClient :many
SELECT * FROM time_entries
WHERE user_id = $1 AND client_id = $2 AND invoiced = FALSE AND billable = TRUE
ORDER BY date ASC;

-- name: CreateTimeEntry :one
INSERT INTO time_entries (
    user_id, client_id, date, hours, hourly_rate, description, project, billable
) VALUES (
    $1, $2, $3, $4, $5, $6, $7, $8
)
RETURNING *;

-- name: MarkTimeEntriesInvoiced :exec
UPDATE time_entries
SET invoiced = TRUE, invoice_id = $1
WHERE id = ANY($2::uuid[]) AND invoiced = FALSE;

-- name: DeleteTimeEntry :exec
DELETE FROM time_entries
WHERE id = $1 AND user_id = $2 AND invoiced = FALSE;

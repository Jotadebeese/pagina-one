-- name: ListClientsByUser :many
SELECT * FROM clients
WHERE user_id = $1
ORDER BY company_name ASC;

-- name: CreateClient :one
INSERT INTO clients (
    user_id, company_name, contact_name, email, address, default_hourly_rate, currency
) VALUES (
    $1, $2, $3, $4, $5, $6, $7
)
RETURNING *;

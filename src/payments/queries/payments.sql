/* @name FindByKey */
SELECT id, user_id, subscription_id, idempotency_key, amount_cents, currency, provider, status, created_at
FROM payments
WHERE user_id = :userId AND idempotency_key = :idempotencyKey;

/* @name Save */
INSERT INTO payments (user_id, subscription_id, idempotency_key, amount_cents, currency, provider, status)
VALUES (:userId, :subscriptionId, :idempotencyKey, :amountCents, :currency, :provider, :status)
RETURNING id, user_id, subscription_id, idempotency_key, amount_cents, currency, provider, status, created_at;

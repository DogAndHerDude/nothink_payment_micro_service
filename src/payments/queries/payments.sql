/* @name FindByKey */
SELECT id, user_id, subscription_id, idempotency_key, external_id, amount_cents, currency, provider, status, created_at
FROM payments
WHERE user_id = :userId AND idempotency_key = :idempotencyKey;

/* @name FindByExternalId */
SELECT id, user_id, subscription_id, idempotency_key, external_id, amount_cents, currency, provider, status, created_at
FROM payments
WHERE external_id = :externalId;

/* @name Save */
INSERT INTO payments (user_id, subscription_id, idempotency_key, external_id, amount_cents, currency, provider, status)
VALUES (:userId, :subscriptionId, :idempotencyKey, :externalId, :amountCents, :currency, :provider, :status)
RETURNING id, user_id, subscription_id, idempotency_key, external_id, amount_cents, currency, provider, status, created_at;

/* @name Update */
UPDATE payments
SET status = COALESCE(:status, status)
WHERE external_id = :externalId
RETURNING id, user_id, subscription_id, idempotency_key, external_id, amount_cents, currency, provider, status, created_at;

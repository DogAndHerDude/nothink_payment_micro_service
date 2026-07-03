/* @name FindById */
SELECT id, user_id, external_id, subscription_type, length_days, start_date, end_date, cancelled_at, status, created_at
FROM subscriptions
WHERE id = :id;

/* @name FindByExternalId */
SELECT id, user_id, external_id, subscription_type, length_days, start_date, end_date, cancelled_at, status, created_at
FROM subscriptions
WHERE external_id = :externalId;

/* @name Save */
INSERT INTO subscriptions (user_id, external_id, subscription_type, length_days, start_date, end_date, status)
VALUES (:userId, :externalId, :subscriptionType, :lengthDays, :startDate, :endDate, :status)
RETURNING id, user_id, external_id, subscription_type, length_days, start_date, end_date, cancelled_at, status, created_at;

/* @name Update */
UPDATE subscriptions
SET subscription_type = COALESCE(:subscriptionType, subscription_type),
    length_days       = COALESCE(:lengthDays, length_days),
    start_date        = COALESCE(:startDate, start_date),
    end_date          = COALESCE(:endDate, end_date),
    cancelled_at      = COALESCE(:cancelledAt, cancelled_at),
    status            = COALESCE(:status, status)
WHERE external_id = :externalId
RETURNING id, user_id, external_id, subscription_type, length_days, start_date, end_date, cancelled_at, status, created_at;

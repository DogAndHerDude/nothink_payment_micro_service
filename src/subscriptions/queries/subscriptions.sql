/* @name FindById */
SELECT id, user_id, subscription_type, length_days, renew_date, status, created_at
FROM subscriptions
WHERE id = :id;

/* @name Save */
INSERT INTO subscriptions (user_id, subscription_type, length_days, renew_date, status)
VALUES (:userId, :subscriptionType, :lengthDays, :renewDate, :status)
RETURNING id, user_id, subscription_type, length_days, renew_date, status, created_at;

/* @name Update */
UPDATE subscriptions
SET subscription_type = COALESCE(:subscriptionType, subscription_type),
    length_days       = COALESCE(:lengthDays, length_days),
    renew_date        = COALESCE(:renewDate, renew_date),
    status            = COALESCE(:status, status)
WHERE id = :id
RETURNING id, user_id, subscription_type, length_days, renew_date, status, created_at;

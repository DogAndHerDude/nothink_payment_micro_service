/* @name FindById */
SELECT id, user_id, subscription_type, length_days, renew_date, status, created_at
FROM subscriptions
WHERE id = :id;

/* @name Save */
INSERT INTO subscriptions (user_id, subscription_type, length_days, renew_date, status)
VALUES (:userId, :subscriptionType, :lengthDays, :renewDate, :status)
RETURNING id, user_id, subscription_type, length_days, renew_date, status, created_at;

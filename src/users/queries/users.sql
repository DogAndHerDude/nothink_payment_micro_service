/* @name FindByEmail */
SELECT id, email, name, created_at
FROM users
WHERE email = :email;

/* @name Save */
INSERT INTO users (email, name)
VALUES (:email, :name)
RETURNING id, email, name, created_at;

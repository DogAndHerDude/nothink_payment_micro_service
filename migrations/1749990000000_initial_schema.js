/** @type {import('node-pg-migrate').MigrationBuilder} */
exports.up = (pgm) => {
  pgm.sql(`
    CREATE TABLE users (
      id          SERIAL PRIMARY KEY,
      email       VARCHAR NOT NULL UNIQUE,
      name        VARCHAR NOT NULL,
      created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE subscriptions (
      id                SERIAL PRIMARY KEY,
      user_id           INTEGER NOT NULL REFERENCES users(id),
      subscription_type VARCHAR NOT NULL,
      length_days       INTEGER NOT NULL,
      renew_date        DATE NOT NULL,
      status            VARCHAR NOT NULL DEFAULT 'active',
      created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE payments (
      id               SERIAL PRIMARY KEY,
      user_id          INTEGER NOT NULL REFERENCES users(id),
      subscription_id  INTEGER REFERENCES subscriptions(id),
      idempotency_key  VARCHAR NOT NULL,
      amount_cents     INTEGER NOT NULL,
      currency         VARCHAR NOT NULL,
      provider         VARCHAR NOT NULL,
      status           VARCHAR NOT NULL DEFAULT 'completed',
      created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (user_id, idempotency_key)
    );
  `);
};

exports.down = (pgm) => {
  pgm.sql(`
    DROP TABLE IF EXISTS payments;
    DROP TABLE IF EXISTS subscriptions;
    DROP TABLE IF EXISTS users;
  `);
};

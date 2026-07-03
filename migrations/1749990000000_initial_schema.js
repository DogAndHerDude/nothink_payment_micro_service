/** @type {import('node-pg-migrate').MigrationBuilder} */
exports.up = (pgm) => {
  pgm.sql(`
    CREATE TABLE subscriptions (
      id                SERIAL PRIMARY KEY,
      user_id           INTEGER NOT NULL,
      external_id       VARCHAR NOT NULL,
      subscription_type VARCHAR NOT NULL,
      length_days       INTEGER NOT NULL,
      start_date        DATE NOT NULL,
      end_date          DATE NOT NULL,
      cancelled_at      TIMESTAMPTZ,
      status            VARCHAR NOT NULL DEFAULT 'active',
      created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE UNIQUE INDEX subscriptions_external_id_idx ON subscriptions (external_id);

    CREATE TABLE payments (
      id               SERIAL PRIMARY KEY,
      user_id          INTEGER NOT NULL,
      subscription_id  INTEGER REFERENCES subscriptions(id),
      idempotency_key  VARCHAR NOT NULL,
      external_id      VARCHAR NOT NULL,
      amount_cents     INTEGER NOT NULL,
      currency         VARCHAR NOT NULL,
      provider         VARCHAR NOT NULL,
      status           VARCHAR NOT NULL DEFAULT 'completed',
      created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE (user_id, idempotency_key)
    );

    CREATE UNIQUE INDEX payments_external_id_idx ON payments (external_id);
  `);
};

exports.down = (pgm) => {
  pgm.sql(`
    DROP TABLE IF EXISTS payments;
    DROP TABLE IF EXISTS subscriptions;
  `);
};

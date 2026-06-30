/** @type {import('node-pg-migrate').MigrationBuilder} */
exports.up = (pgm) => {
  pgm.sql(`
    ALTER TABLE payments DROP CONSTRAINT payments_user_id_fkey;
    ALTER TABLE subscriptions DROP CONSTRAINT subscriptions_user_id_fkey;
    DROP TABLE users;
  `);
};

exports.down = (pgm) => {
  pgm.sql(`
    CREATE TABLE users (
      id          SERIAL PRIMARY KEY,
      email       VARCHAR NOT NULL UNIQUE,
      name        VARCHAR NOT NULL,
      created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
    ALTER TABLE subscriptions ADD CONSTRAINT subscriptions_user_id_fkey FOREIGN KEY (user_id) REFERENCES users(id);
    ALTER TABLE payments ADD CONSTRAINT payments_user_id_fkey FOREIGN KEY (user_id) REFERENCES users(id);
  `);
};

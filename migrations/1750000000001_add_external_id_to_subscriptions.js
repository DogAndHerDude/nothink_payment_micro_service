/** @type {import('node-pg-migrate').MigrationBuilder} */
exports.up = (pgm) => {
  pgm.sql(`
    ALTER TABLE subscriptions ADD COLUMN external_id VARCHAR NOT NULL;
    CREATE UNIQUE INDEX subscriptions_external_id_idx ON subscriptions (external_id);
  `);
};

exports.down = (pgm) => {
  pgm.sql(`
    DROP INDEX subscriptions_external_id_idx;
    ALTER TABLE subscriptions DROP COLUMN external_id;
  `);
};

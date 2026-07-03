/** @type {import('node-pg-migrate').MigrationBuilder} */
exports.up = (pgm) => {
  pgm.sql(`
    ALTER TABLE payments ADD COLUMN external_id VARCHAR NOT NULL;
    CREATE UNIQUE INDEX payments_external_id_idx ON payments (external_id);
  `);
};

exports.down = (pgm) => {
  pgm.sql(`
    DROP INDEX payments_external_id_idx;
    ALTER TABLE payments DROP COLUMN external_id;
  `);
};

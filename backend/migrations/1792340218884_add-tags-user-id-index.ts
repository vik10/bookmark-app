import type { ColumnDefinitions, MigrationBuilder } from "node-pg-migrate";

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createIndex("tags", "user_id", {
    name: "idx_tags_user_id",
  });
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropIndex("tags", "user_id", {
    name: "idx_tags_user_id",
  });
}

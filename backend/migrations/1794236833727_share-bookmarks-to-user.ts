import type { ColumnDefinitions, MigrationBuilder } from "node-pg-migrate";

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createTable("bookmark_shares", {
    id: {
      type: "serial",
      primaryKey: true,
      notNull: true,
    },
    bookmark_id: {
      type: "integer",
      notNull: true,
      references: "bookmarks(id)",
      onDelete: "CASCADE",
    },
    shared_with_user_id: {
      type: "integer",
      notNull: true,
      references: "users(id)",
      onDelete: "CASCADE",
    },
    created_at: {
      type: "timestamp",
      default: pgm.func("CURRENT_TIMESTAMP"),
    },
  });
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable("bookmark_shares");
}

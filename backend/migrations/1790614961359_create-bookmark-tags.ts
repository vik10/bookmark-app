import type { ColumnDefinitions, MigrationBuilder } from "node-pg-migrate";

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.createTable("bookmark_tags", {
    bookmark_id: {
      type: "integer",
      notNull: true,
      references: "bookmarks(id)",
      onDelete: "CASCADE",
    },
    tag_id: {
      type: "integer",
      notNull: true,
      references: "tags(id)",
      onDelete: "CASCADE",
    },
  });

  pgm.addConstraint("bookmark_tags", "bookmark_tags_pkey", {
    primaryKey: ["bookmark_id", "tag_id"],
  });
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropTable("bookmark_tags");
}

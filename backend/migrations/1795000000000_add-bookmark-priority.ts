import type { ColumnDefinitions, MigrationBuilder } from "node-pg-migrate";

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  pgm.addColumn("bookmarks", {
    priority: {
      type: "text",
      notNull: true,
      default: "medium",
    },
  });
  pgm.addConstraint(
    "bookmarks",
    "bookmarks_priority_check",
    "CHECK (priority IN ('high', 'medium', 'low'))",
  );
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  pgm.dropConstraint("bookmarks", "bookmarks_priority_check");
  pgm.dropColumn("bookmarks", "priority");
}

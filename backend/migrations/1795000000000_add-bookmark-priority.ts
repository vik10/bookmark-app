import type { ColumnDefinitions, MigrationBuilder } from "node-pg-migrate";
import {
  addBookmarkPriority,
  removeBookmarkPriority,
} from "./bookmark-priority-operations.mjs";

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
  addBookmarkPriority(pgm);
}

export async function down(pgm: MigrationBuilder): Promise<void> {
  removeBookmarkPriority(pgm);
}

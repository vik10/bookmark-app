import assert from "node:assert/strict";
import test from "node:test";
import {
  addBookmarkPriority,
  removeBookmarkPriority,
} from "../migrations/bookmark-priority-operations.mjs";

test("priority migration operations set defaults and a supported-value constraint", () => {
  const operations = [];
  const migrationBuilder = {
    addColumn: (...args) => operations.push(["addColumn", ...args]),
    addConstraint: (...args) => operations.push(["addConstraint", ...args]),
  };

  addBookmarkPriority(migrationBuilder);

  assert.deepEqual(operations, [
    [
      "addColumn",
      "bookmarks",
      {
        priority: { type: "text", notNull: true, default: "medium" },
      },
    ],
    [
      "addConstraint",
      "bookmarks",
      "bookmarks_priority_check",
      { check: "priority IN ('high', 'medium', 'low')" },
    ],
  ]);
});

test("priority migration rollback removes its constraint and column", () => {
  const operations = [];
  const migrationBuilder = {
    dropConstraint: (...args) =>
      operations.push(["dropConstraint", ...args]),
    dropColumn: (...args) => operations.push(["dropColumn", ...args]),
  };

  removeBookmarkPriority(migrationBuilder);

  assert.deepEqual(operations, [
    ["dropConstraint", "bookmarks", "bookmarks_priority_check"],
    ["dropColumn", "bookmarks", "priority"],
  ]);
});

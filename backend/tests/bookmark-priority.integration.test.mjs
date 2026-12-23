import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../../", import.meta.url);

test("AC1: bookmark schema and persistence contract carry supported priorities", async () => {
  const schema = await readFile(
    new URL("shared/schemas/bookmark.schema.ts", root),
    "utf8",
  );
  const repository = await readFile(
    new URL("backend/src/repositories/bookmark.repository.ts", root),
    "utf8",
  );

  assert.match(schema, /priority/);
  assert.match(schema, /high.*medium.*low|enum\(\["high", "medium", "low"\]\)/);
  assert.match(repository, /priority/);
  assert.match(repository, /RETURNING[^;]*priority|priority[^;]*RETURNING/s);
});

test("AC5 and AC6: priority migration backfills and constrains existing rows", async () => {
  const migration = await readFile(
    new URL("backend/migrations/1795000000000_add-bookmark-priority.ts", root),
    "utf8",
  );

  assert.match(migration, /addColumn/);
  assert.match(migration, /medium/);
  assert.match(migration, /notNull:\s*true/);
  assert.match(migration, /high.*medium.*low|high', 'medium', 'low|CHECK/s);
  assert.match(migration, /dropColumn/);
});

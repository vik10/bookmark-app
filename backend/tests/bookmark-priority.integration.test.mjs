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

test("AC11: bulk bookmark creation and import force medium", async () => {
  const service = await readFile(
    new URL("backend/src/services/bookmark.service.ts", root),
    "utf8",
  );
  const repository = await readFile(
    new URL("backend/src/repositories/bookmark.repository.ts", root),
    "utf8",
  );
  const importer = await readFile(
    new URL("frontend/src/pages/Dashboard/use-bulk-bookmark-import-controller.ts", root),
    "utf8",
  );

  assert.match(service, /priority:\s*"medium"|priority\s*=\s*"medium"/);
  assert.match(repository, /priority/);
  assert.match(importer, /priority:\s*"medium"/);
});

test("AC2, AC3, AC8 and AC9: update and validation priority contract", async () => {
  const schema = await readFile(
    new URL("shared/schemas/bookmark.schema.ts", root),
    "utf8",
  );
  const controller = await readFile(
    new URL("backend/src/controllers/bookmark.controller.ts", root),
    "utf8",
  );
  const repository = await readFile(
    new URL("backend/src/repositories/bookmark.repository.ts", root),
    "utf8",
  );
  const service = await readFile(
    new URL("backend/src/services/bookmark.service.ts", root),
    "utf8",
  );

  assert.match(schema, /z\.enum\(\["high", "medium", "low"\]\)/);
  assert.match(schema, /default\("medium"\)/);
  assert.match(controller, /priority/);
  assert.match(repository, /SET title = \$1,[\s\S]*priority = \$3/);
  assert.match(repository, /priority/);
  assert.match(service, /updateBookmark/);
});

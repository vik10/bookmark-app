import assert from "node:assert/strict";
import test from "node:test";
import { resolveTestDatabaseTarget } from "./test-database-target.mjs";

test("requires an explicit bookmark_test PostgreSQL connection target", () => {
  assert.throws(() => resolveTestDatabaseTarget(undefined), /required/);
  assert.throws(
    () =>
      resolveTestDatabaseTarget(
        "postgres://tester:secret@localhost/another_database",
      ),
    /bookmark_test/,
  );
  assert.throws(
    () =>
      resolveTestDatabaseTarget(
        "https://tester:secret@localhost/bookmark_test",
      ),
    /PostgreSQL/,
  );

  const target = resolveTestDatabaseTarget(
    "postgres://tester:secret@localhost/bookmark_test",
  );
  assert.equal(target.pathname, "/bookmark_test");
});

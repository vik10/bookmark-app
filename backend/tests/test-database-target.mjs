import { URL } from "node:url";

export function resolveTestDatabaseTarget(databaseUrl) {
  if (typeof databaseUrl !== "string" || databaseUrl.trim() === "") {
    throw new Error("ZF7_TEST_DATABASE_URL is required for PostgreSQL tests");
  }

  let target;
  try {
    target = new URL(databaseUrl);
  } catch {
    throw new Error("ZF7_TEST_DATABASE_URL must be a valid PostgreSQL URL");
  }

  if (!["postgres:", "postgresql:"].includes(target.protocol)) {
    throw new Error("ZF7_TEST_DATABASE_URL must use PostgreSQL");
  }
  if (!target.hostname || !target.username) {
    throw new Error(
      "ZF7_TEST_DATABASE_URL must include a host and database user",
    );
  }
  if (target.pathname !== "/bookmark_test") {
    throw new Error(
      "ZF7_TEST_DATABASE_URL must target the disposable bookmark_test database",
    );
  }
  if (target.hash) {
    throw new Error("ZF7_TEST_DATABASE_URL must not include a fragment");
  }

  return target;
}

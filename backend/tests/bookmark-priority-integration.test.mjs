import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { randomUUID } from "node:crypto";
import process from "node:process";
import { promisify } from "node:util";
import test from "node:test";
import request from "supertest";
import { down, up } from "../migrations/1795000000000_add-bookmark-priority.ts";
import { resolveTestDatabaseTarget } from "./test-database-target.mjs";

const execFileAsync = promisify(execFile);
const testDatabaseUrl = process.env.ZF7_TEST_DATABASE_URL;

const quoteIdentifier = (identifier) =>
  `"${identifier.replaceAll('"', '""')}"`;

const applyMigrationOperations = async (client, migration) => {
  const operations = [];
  const migrationBuilder = {
    addColumn: (table, columns) => {
      for (const [column, definition] of Object.entries(columns)) {
        const clauses = [definition.type];
        if (definition.notNull) clauses.push("NOT NULL");
        if (definition.default !== undefined) {
          const value = String(definition.default).replaceAll("'", "''");
          clauses.push(`DEFAULT '${value}'`);
        }
        operations.push(
          `ALTER TABLE ${quoteIdentifier(table)} ADD COLUMN ${quoteIdentifier(column)} ${clauses.join(" ")}`,
        );
      }
    },
    addConstraint: (table, name, definition) => {
      operations.push(
        `ALTER TABLE ${quoteIdentifier(table)} ADD CONSTRAINT ${quoteIdentifier(name)} CHECK (${definition.check})`,
      );
    },
    dropConstraint: (table, name) => {
      operations.push(
        `ALTER TABLE ${quoteIdentifier(table)} DROP CONSTRAINT ${quoteIdentifier(name)}`,
      );
    },
    dropColumn: (table, column) => {
      operations.push(
        `ALTER TABLE ${quoteIdentifier(table)} DROP COLUMN ${quoteIdentifier(column)}`,
      );
    },
  };

  await migration(migrationBuilder);
  for (const operation of operations) {
    await client.query(operation);
  }
};

const assertDatabaseRejects = async (client, query, values) => {
  await client.query("SAVEPOINT priority_constraint_check");
  try {
    await assert.rejects(client.query(query, values));
  } finally {
    await client.query("ROLLBACK TO SAVEPOINT priority_constraint_check");
    await client.query("RELEASE SAVEPOINT priority_constraint_check");
  }
};

const verifyPriorityMigration = async (pool) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query(`
      CREATE TEMP TABLE bookmarks (
        id integer PRIMARY KEY,
        title text NOT NULL
      )
    `);
    await client.query(
      "INSERT INTO bookmarks (id, title) VALUES (1, 'existing one'), (2, 'existing two')",
    );

    await applyMigrationOperations(client, up);

    const backfilled = await client.query(
      "SELECT priority FROM bookmarks ORDER BY id",
    );
    assert.deepEqual(
      backfilled.rows.map(({ priority }) => priority),
      ["medium", "medium"],
    );

    await client.query(
      "INSERT INTO bookmarks (id, title) VALUES (3, 'defaulted')",
    );
    const defaulted = await client.query(
      "SELECT priority FROM bookmarks WHERE id = 3",
    );
    assert.equal(defaulted.rows[0].priority, "medium");

    await assertDatabaseRejects(
      client,
      "INSERT INTO bookmarks (id, title, priority) VALUES (4, 'invalid', 'urgent')",
    );
    await assertDatabaseRejects(
      client,
      "INSERT INTO bookmarks (id, title, priority) VALUES (5, 'null', NULL)",
    );

    await applyMigrationOperations(client, down);
    const rolledBack = await client.query(
      `SELECT column_name
       FROM information_schema.columns
       WHERE table_schema = pg_my_temp_schema()::regnamespace::text
         AND table_name = 'bookmarks'
         AND column_name = 'priority'`,
    );
    assert.equal(rolledBack.rows.length, 0);
  } finally {
    await client.query("ROLLBACK");
    client.release();
  }
};

test(
  "bookmark priority PostgreSQL migration and API integration",
  { skip: !testDatabaseUrl },
  async () => {
    const target = resolveTestDatabaseTarget(testDatabaseUrl);
    const databaseName = target.pathname.slice(1);

    process.env.DATABASE_HOST = target.hostname;
    process.env.DATABASE_PORT = target.port || "5432";
    process.env.DATABASE_NAME = databaseName;
    process.env.DATABASE_USER = decodeURIComponent(target.username);
    process.env.DATABASE_PASSWORD = decodeURIComponent(target.password);

    const targetPoolModule = await import("pg");
    const targetPool = new targetPoolModule.Pool({
      connectionString: target.toString(),
    });
    try {
      const identity = await targetPool.query("SELECT current_database()");
      assert.equal(identity.rows[0].current_database, "bookmark_test");
    } finally {
      await targetPool.end();
    }

    await execFileAsync(
      "npm",
      ["--prefix", "backend", "run", "migrate:up"],
      {
        env: {
          ...process.env,
          DATABASE_URL: target.toString(),
          PGDATABASE: databaseName,
        },
      },
    );

    const { default: pool } = await import("../src/config/db.ts");
    const { app } = await import("../src/server.ts");
    const agent = request.agent(app);
    const uniqueId = randomUUID().replaceAll("-", "");
    const email = `zf7-priority-${uniqueId}@example.test`;
    const functionName = `zf7_priority_failure_${uniqueId}`;
    const triggerName = `zf7_priority_failure_${uniqueId}`;
    let userCreated = false;
    let functionCreated = false;
    let triggerCreated = false;
    let loggedIn = false;

    try {
      await verifyPriorityMigration(pool);

      const column = await pool.query(
        `SELECT is_nullable, column_default
         FROM information_schema.columns
         WHERE table_schema = current_schema()
           AND table_name = 'bookmarks'
           AND column_name = 'priority'`,
      );
      assert.equal(column.rows.length, 1);
      assert.equal(column.rows[0].is_nullable, "NO");
      assert.match(column.rows[0].column_default, /medium/);
      const constraint = await pool.query(
        `SELECT pg_get_constraintdef(oid) AS definition
         FROM pg_constraint
         WHERE conrelid = 'bookmarks'::regclass
           AND conname = 'bookmarks_priority_check'`,
      );
      assert.equal(constraint.rows.length, 1);
      assert.match(constraint.rows[0].definition, /high.*medium.*low/);

      const signup = await agent.post("/api/auth/signup").send({
        firstName: "ZF7",
        lastName: "Integration",
        email,
        password: "synthetic-password",
      });
      assert.equal(signup.status, 201);
      userCreated = true;

      const login = await agent.post("/api/auth/login").send({
        email,
        password: "synthetic-password",
      });
      assert.equal(login.status, 200);
      loggedIn = true;

      const userResult = await pool.query(
        "SELECT id FROM users WHERE email = $1",
        [email],
      );
      const userId = userResult.rows[0].id;

      for (const priority of ["high", "medium", "low"]) {
        const created = await agent.post("/api/bookmarks").send({
          title: `Priority ${priority} ${uniqueId}`,
          url: `https://example.test/${priority}`,
          description: "Synthetic priority test",
          priority,
        });
        assert.equal(created.status, 201);

        const detail = await agent.get(`/api/bookmarks/${created.body.data.id}`);
        assert.equal(detail.status, 200);
        assert.equal(detail.body.data.priority, priority);
      }

      const defaultCreate = await agent.post("/api/bookmarks").send({
        title: `Default priority ${uniqueId}`,
        url: "https://example.test/default",
      });
      assert.equal(defaultCreate.status, 201);
      const defaultDetail = await agent.get(
        `/api/bookmarks/${defaultCreate.body.data.id}`,
      );
      assert.equal(defaultDetail.status, 200);
      assert.equal(defaultDetail.body.data.priority, "medium");

      const editableCreate = await agent.post("/api/bookmarks").send({
        title: `Editable priority ${uniqueId}`,
        url: "https://example.test/editable",
        priority: "low",
      });
      assert.equal(editableCreate.status, 201);
      const bookmarkId = editableCreate.body.data.id;

      for (const priority of ["urgent", "High", "", null]) {
        const invalidCreate = await agent.post("/api/bookmarks").send({
          title: `Invalid create ${uniqueId}`,
          url: "https://example.test/invalid",
          priority,
        });
        assert.equal(invalidCreate.status, 400);

        const invalidUpdate = await agent
          .put(`/api/bookmarks/${bookmarkId}`)
          .send({
            title: `Editable priority ${uniqueId}`,
            url: "https://example.test/editable",
            tagIds: [],
            priority,
          });
        assert.equal(invalidUpdate.status, 400);
      }

      const listAfterInvalidRequests = await agent.get("/api/bookmarks");
      assert.equal(listAfterInvalidRequests.status, 200);
      assert.equal(
        listAfterInvalidRequests.body.data.some((bookmark) =>
          bookmark.title.startsWith(`Invalid create ${uniqueId}`),
        ),
        false,
      );
      const unchanged = await agent.get(`/api/bookmarks/${bookmarkId}`);
      assert.equal(unchanged.body.data.priority, "low");

      const updated = await agent.put(`/api/bookmarks/${bookmarkId}`).send({
        title: `Editable priority ${uniqueId}`,
        url: "https://example.test/editable",
        tagIds: [],
        priority: "high",
      });
      assert.equal(updated.status, 200);
      assert.equal(updated.body.data.priority, "high");
      const updatedDetail = await agent.get(`/api/bookmarks/${bookmarkId}`);
      assert.equal(updatedDetail.body.data.priority, "high");

      const bulk = await agent.post("/api/bookmarks/bulk").send({
        bookmarks: [
          {
            title: `Bulk high ${uniqueId}`,
            url: "https://example.test/bulk-high",
            priority: "high",
          },
          {
            title: `Bulk omitted ${uniqueId}`,
            url: "https://example.test/bulk-omitted",
          },
        ],
      });
      assert.equal(bulk.status, 201);
      const bulkList = await agent.get("/api/bookmarks");
      const imported = bulkList.body.data.filter((bookmark) =>
        bookmark.title.includes(uniqueId),
      );
      assert.equal(
        imported.filter((bookmark) => bookmark.title.startsWith("Bulk "))
          .length,
        2,
      );
      assert.ok(
        imported
          .filter((bookmark) => bookmark.title.startsWith("Bulk "))
          .every((bookmark) => bookmark.priority === "medium"),
      );

      await pool.query(
        `CREATE FUNCTION ${quoteIdentifier(functionName)}()
         RETURNS trigger
         LANGUAGE plpgsql
         AS $$
         BEGIN
           IF NEW.user_id = ${Number(userId)} AND NEW.priority = 'low' THEN
             RAISE EXCEPTION 'synthetic priority write failure';
           END IF;
           RETURN NEW;
         END;
         $$`,
      );
      functionCreated = true;
      await pool.query(
        `CREATE TRIGGER ${quoteIdentifier(triggerName)}
         BEFORE INSERT OR UPDATE OF priority ON bookmarks
         FOR EACH ROW EXECUTE FUNCTION ${quoteIdentifier(functionName)}()`,
      );
      triggerCreated = true;

      const failedCreate = await agent.post("/api/bookmarks").send({
        title: `Failed create ${uniqueId}`,
        url: "https://example.test/failed-create",
        priority: "low",
      });
      assert.equal(failedCreate.status, 500);

      const failedUpdate = await agent.put(`/api/bookmarks/${bookmarkId}`).send({
        title: `Editable priority ${uniqueId}`,
        url: "https://example.test/editable",
        tagIds: [],
        priority: "low",
      });
      assert.equal(failedUpdate.status, 500);
      const afterDatabaseFailure = await agent.get(
        `/api/bookmarks/${bookmarkId}`,
      );
      assert.equal(afterDatabaseFailure.status, 200);
      assert.equal(afterDatabaseFailure.body.data.priority, "high");

      const failedCreateRows = await pool.query(
        "SELECT count(*)::int AS count FROM bookmarks WHERE user_id = $1 AND title = $2",
        [userId, `Failed create ${uniqueId}`],
      );
      assert.equal(failedCreateRows.rows[0].count, 0);
    } finally {
      if (triggerCreated) {
        await pool.query(
          `DROP TRIGGER ${quoteIdentifier(triggerName)} ON bookmarks`,
        );
      }
      if (functionCreated) {
        await pool.query(`DROP FUNCTION ${quoteIdentifier(functionName)}()`);
      }
      if (loggedIn) {
        const logout = await agent.post("/api/auth/logout");
        assert.equal(logout.status, 200);
      }
      if (userCreated) {
        await pool.query("DELETE FROM users WHERE email = $1", [email]);
      }
      await pool.end();
    }
  },
);

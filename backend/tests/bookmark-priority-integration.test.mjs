import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import process from "node:process";
import { promisify } from "node:util";
import test from "node:test";
import request from "supertest";

const execFileAsync = promisify(execFile);
const testDatabaseUrl = process.env.ZF7_TEST_DATABASE_URL;
const testDatabaseName =
  process.env.DATABASE_NAME || testDatabaseUrl?.split("/").pop() || "";

test("bookmark priority PostgreSQL/API integration", { skip: testDatabaseName !== "bookmark_test" }, async () => {
  process.env.DATABASE_NAME = "bookmark_test";
  process.env.DATABASE_HOST ||= "localhost";
  process.env.DATABASE_PORT ||= "5432";
  process.env.DATABASE_USER ||= "postgres";
  process.env.DATABASE_PASSWORD ||= "";

  const { app } = await import("../src/server.ts");
  const pool = (await import("../src/config/db.ts")).default;

  await execFileAsync(
    "npm",
    ["--prefix", "backend", "run", "migrate:up"],
    {
      env: { ...process.env },
    },
  );

  await pool.query("DELETE FROM bookmark_tags");
  await pool.query("DELETE FROM bookmark_shares");
  await pool.query("DELETE FROM bookmarks");
  await pool.query("DELETE FROM user_sessions");
  await pool.query("DELETE FROM users");

  const agent = request.agent(app);
  const signup = await agent.post("/api/auth/signup").send({
    firstName: "ZF7",
    lastName: "Test",
    email: "zf7-priority@example.com",
    password: "synthetic-password",
  });
  assert.equal(signup.status, 201);

  const login = await agent.post("/api/auth/login").send({
    email: "zf7-priority@example.com",
    password: "synthetic-password",
  });
  assert.equal(login.status, 200);

  for (const priority of ["high", "medium", "low"]) {
    const created = await agent.post("/api/bookmarks").send({
      title: `Priority ${priority}`,
      url: `https://example.com/${priority}`,
      description: "synthetic",
      priority,
    });
    assert.equal(created.status, 201);
  }

  const list = await agent.get("/api/bookmarks");
  assert.equal(list.status, 200);
  const priorities = list.body.data.map((bookmark) => bookmark.priority);
  assert.deepEqual(
    [...priorities].sort(),
    ["high", "low", "medium"],
  );

  for (const invalidPriority of ["urgent", "High", "", null]) {
    const invalid = await agent.post("/api/bookmarks").send({
      title: "Invalid",
      url: "https://example.com/invalid",
      priority: invalidPriority,
    });
    assert.equal(invalid.status, 400);
  }

  const lowBookmark = list.body.data.find(
    (bookmark) => bookmark.priority === "low",
  );
  const updated = await agent.put(`/api/bookmarks/${lowBookmark.id}`).send({
    title: lowBookmark.title,
    url: lowBookmark.url,
    description: lowBookmark.description,
    tagIds: [],
    priority: "high",
  });
  assert.equal(updated.status, 200);
  assert.equal(updated.body.data.priority, "high");

  const bulk = await agent.post("/api/bookmarks/bulk").send({
    bookmarks: [
      {
        title: "Bulk high",
        url: "https://example.com/bulk-high",
        priority: "high",
      },
      {
        title: "Bulk omitted",
        url: "https://example.com/bulk-omitted",
      },
    ],
  });
  assert.equal(bulk.status, 201);
  const bulkList = await agent.get("/api/bookmarks");
  const syntheticBulk = bulkList.body.data.filter((bookmark) =>
    bookmark.title.startsWith("Bulk "),
  );
  assert.equal(syntheticBulk.length, 2);
  assert.ok(syntheticBulk.every((bookmark) => bookmark.priority === "medium"));

  const defaultCreate = await agent.post("/api/bookmarks").send({
    title: "Default priority",
    url: "https://example.com/default",
  });
  assert.equal(defaultCreate.status, 201);
  const defaultList = await agent.get("/api/bookmarks");
  const defaultBookmark = defaultList.body.data.find(
    (bookmark) => bookmark.title === "Default priority",
  );
  assert.equal(defaultBookmark.priority, "medium");

  const schema = await pool.query(`
    SELECT is_nullable, column_default
    FROM information_schema.columns
    WHERE table_name = 'bookmarks' AND column_name = 'priority'
  `);
  assert.equal(schema.rows[0].is_nullable, "NO");
  assert.match(schema.rows[0].column_default, /medium/);

  const constraint = await pool.query(`
    SELECT pg_get_constraintdef(oid)
    FROM pg_constraint
    WHERE conrelid = 'bookmarks'::regclass
      AND conname = 'bookmarks_priority_check'
  `);
  assert.equal(constraint.rows.length, 1);

  await pool.query("DELETE FROM bookmark_tags");
  await pool.query("DELETE FROM bookmark_shares");
  await pool.query("DELETE FROM bookmarks");
  await pool.query("DELETE FROM user_sessions");
  await pool.query("DELETE FROM users");
  await pool.end();
});

import assert from "node:assert/strict";
import test from "node:test";
import {
  createBookmarkSchema,
  createBulkBookmarkSchema,
} from "../../shared/schemas/bookmark.schema.ts";
import pool from "../src/config/db.ts";
import {
  insertBookmark,
  insertBulkBookmarks,
  updateBookmark,
} from "../src/repositories/bookmark.repository.ts";

test("priority schema accepts only lower-case values and defaults create requests to medium", () => {
  for (const priority of ["high", "medium", "low"]) {
    assert.equal(
      createBookmarkSchema.safeParse({
        title: "Test",
        url: "https://example.com",
        priority,
      }).success,
      true,
    );
  }

  const defaulted = createBookmarkSchema.parse({
    title: "Test",
    url: "https://example.com",
  });
  assert.equal(defaulted.priority, "medium");

  for (const priority of ["urgent", "High", "", null]) {
    assert.equal(
      createBookmarkSchema.safeParse({
        title: "Test",
        url: "https://example.com",
        priority,
      }).success,
      false,
    );
  }
});

test("bulk schema behavior keeps omitted and supplied priorities as received for repository enforcement", () => {
  const parsed = createBulkBookmarkSchema.parse({
    bookmarks: [
      {
        title: "One",
        url: "https://example.com/one",
        priority: "high",
      },
      {
        title: "Two",
        url: "https://example.com/two",
      },
    ],
  });
  assert.equal(parsed.bookmarks[0].priority, "high");
  assert.equal(parsed.bookmarks[1].priority, "medium");
});

test("single create repository persists the supplied priority", async () => {
  const originalQuery = pool.query;
  pool.query = async (text, params) => {
    assert.match(text, /priority/);
    assert.equal(params[3], "low");
    return { rows: [{ id: 42, priority: "low" }] };
  };

  try {
    const result = await insertBookmark({
      title: "Test",
      url: "https://example.com",
      description: null,
      priority: "low",
      userId: 7,
      tagIds: [],
    });
    assert.deepEqual(result, { id: 42, priority: "low" });
  } finally {
    pool.query = originalQuery;
  }
});

test("bulk repository always persists medium regardless of supplied priority", async () => {
  const originalQuery = pool.query;
  pool.query = async (text, params) => {
    assert.match(text, /priority/);
    assert.equal(params[3], "medium");
    assert.equal(params[8], "medium");
    return {
      rows: [
        { id: 42, priority: "medium" },
        { id: 43, priority: "medium" },
      ],
    };
  };

  try {
    const result = await insertBulkBookmarks(
      [
        {
          title: "One",
          url: "https://example.com/one",
          priority: "high",
        },
        {
          title: "Two",
          url: "https://example.com/two",
          priority: "low",
        },
      ],
      7,
    );
    assert.deepEqual(result, [
      { id: 42, priority: "medium" },
      { id: 43, priority: "medium" },
    ]);
  } finally {
    pool.query = originalQuery;
  }
});

test("update repository sends the selected priority and commits it", async () => {
  const originalConnect = pool.connect;
  const originalQuery = pool.query;
  const statements = [];
  pool.connect = async () => ({
    query: async (text, params) => {
      statements.push({ text, params });
      if (text.includes("UPDATE bookmarks")) {
        return {
          rows: [
            {
              id: 42,
              title: "Test",
              url: "https://example.com",
              description: null,
              priority: "low",
            },
          ],
        };
      }
      return { rows: [] };
    },
    release: () => undefined,
  });
  pool.query = async () => ({ rows: [] });

  try {
    const result = await updateBookmark({
      id: 42,
      userId: 7,
      title: "Test",
      url: "https://example.com",
      priority: "low",
      tagIds: [],
    });
    const update = statements.find(({ text }) =>
      text.includes("UPDATE bookmarks"),
    );
    assert.equal(update.params[2], "low");
    assert.equal(result.priority, "low");
  } finally {
    pool.connect = originalConnect;
    pool.query = originalQuery;
  }
});

test("create and update repository failures reject instead of producing success", async () => {
  const originalQuery = pool.query;
  pool.query = async () => {
    throw new Error("database unavailable");
  };

  try {
    await assert.rejects(
      insertBookmark({
        title: "Database down",
        url: "https://example.com/down",
        description: null,
        priority: "high",
        userId: 7,
        tagIds: [],
      }),
      /database unavailable/,
    );

    const originalConnect = pool.connect;
    pool.connect = async () => ({
      query: async () => {
        throw new Error("database unavailable");
      },
      release: () => undefined,
    });
    try {
      await assert.rejects(
        updateBookmark({
          id: 42,
          userId: 7,
          title: "Database down",
          url: "https://example.com/down",
          priority: "low",
          tagIds: [],
        }),
        /database unavailable/,
      );
    } finally {
      pool.connect = originalConnect;
    }
  } finally {
    pool.query = originalQuery;
  }
});

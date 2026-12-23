import assert from "node:assert/strict";
import test from "node:test";
import { getBookmarkPriorityBadge } from "../src/pages/Dashboard/bookmark-priority.mjs";

test("priority badge mapping exposes visible labels, semantic colors, and accessible names", async () => {
  const priorities = ["high", "medium", "low"];
  assert.deepEqual(priorities.map(getBookmarkPriorityBadge), [
    { label: "High", color: "error", "aria-label": "Priority: High" },
    { label: "Medium", color: "warning", "aria-label": "Priority: Medium" },
    { label: "Low", color: "success", "aria-label": "Priority: Low" },
  ]);
});

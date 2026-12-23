import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../../", import.meta.url);

test("AC13 and AC14: create form exposes the priority dropdown", async () => {
  const form = await readFile(
    new URL("frontend/src/pages/Dashboard/BookmarkDrawerForm.tsx", root),
    "utf8",
  );

  assert.match(form, /name="priority"|register\("priority"\)/);
  assert.match(form, /🔴 High/);
  assert.match(form, /🟡 Medium/);
  assert.match(form, /🟢 Low/);
});

test("AC15 and AC16: edit form initializes and submits the selected priority", async () => {
  const controller = await readFile(
    new URL("frontend/src/pages/Dashboard/use-dashboard-controller.ts", root),
    "utf8",
  );
  const form = await readFile(
    new URL("frontend/src/pages/Dashboard/BookmarkDrawerForm.tsx", root),
    "utf8",
  );

  assert.match(controller, /priority:\s*bookmark\.priority\s*\?\?\s*"medium"/);
  assert.match(form, /register\("priority"\)/);
});

test("AC17 and AC18: bookmark cards expose accessible colored priority badges", async () => {
  const card = await readFile(
    new URL("frontend/src/pages/Dashboard/BookmarkListItem.tsx", root),
    "utf8",
  );

  assert.match(card, /priority/);
  assert.match(card, /aria-label/);
  assert.match(card, /color="error"/);
  assert.match(card, /"warning"/);
  assert.match(card, /"success"/);
});

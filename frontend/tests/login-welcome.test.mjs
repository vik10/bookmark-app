import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../../", import.meta.url);

test("login page exposes the exact welcome message outside the form", async () => {
  const bookmark = JSON.parse(
    await readFile(new URL("bookmark.json", root), "utf8"),
  );
  const login = await readFile(
    new URL("frontend/src/pages/Login/Login.tsx", root),
    "utf8",
  );

  assert.equal(
    bookmark.login_welcome_message,
    "Welcome to Zerovity Factory vikasssss",
  );

  const welcomeIndex = login.indexOf("{bookmarkJson.login_welcome_message}");
  const formIndex = login.indexOf("<form");

  assert.notEqual(welcomeIndex, -1, "welcome heading is rendered");
  assert.notEqual(formIndex, -1, "login form is rendered");
  assert.ok(welcomeIndex < formIndex, "welcome heading precedes the login form");

  const formStart = login.indexOf("<form");
  const formEnd = login.indexOf("</form>", formStart);
  assert.ok(
    welcomeIndex < formStart && welcomeIndex < formEnd,
    "welcome heading is outside the login form",
  );
});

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

test("login welcome remains within desktop and mobile viewports", async () => {
  const scss = await readFile(
    new URL("frontend/src/pages/Login/Login.scss", root),
    "utf8",
  );

  assert.match(scss, /width:\s*min\(400px,\s*calc\(100%\s+-\s+32px\)\)/);
  assert.match(scss, /box-sizing:\s*border-box/);
  assert.match(scss, /overflow-wrap:\s*break-word/);
  assert.match(
    scss,
    /@media\s*\(max-width:\s*480px\)[\s\S]*\.login-container[\s\S]*width:\s*100%/,
  );
});

test("login request and navigation behavior remains unchanged", async () => {
  const login = await readFile(
    new URL("frontend/src/pages/Login/Login.tsx", root),
    "utf8",
  );

  assert.match(login, /await\s+loginUser\(data\)/);
  assert.match(login, /navigate\("\/dashboard"\)/);
  assert.match(login, /catch\s+\(error\)/);
  assert.match(login, /setError\("root"/);

  const tryBlock = login.match(/try\s*\{([\s\S]*?)\}\s*catch\s*\(error\)/);
  assert.ok(tryBlock, "successful login block is preserved");
  assert.match(tryBlock[1], /await\s+loginUser\(data\)/);
  assert.match(tryBlock[1], /navigate\("\/dashboard"\)/);

  const catchBlock = login.match(/catch\s*\(error\)\s*\{([\s\S]*?)\}\s*\n\s*\}\s*;/);
  assert.ok(catchBlock, "login failure block is preserved");
  assert.match(catchBlock[1], /setError\("root"/);
  assert.doesNotMatch(catchBlock[1], /navigate\("\/dashboard"\)/);
});

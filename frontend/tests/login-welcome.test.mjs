import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { describe, it } from "vitest";

describe("login welcome message", () => {
  it("exposes the exact welcome message outside the form", async () => {
    const bookmark = JSON.parse(
      await readFile(resolve(process.cwd(), "../bookmark.json"), "utf8"),
    );
    const login = await readFile(
      resolve(process.cwd(), "src/pages/Login/Login.tsx"),
      "utf8",
    );

    assert.equal(
      bookmark.login_welcome_message,
      "Welcome to Zerovity Factory",
    );

    const welcomeIndex = login.indexOf("{bookmarkJson.login_welcome_message}");
    const formIndex = login.indexOf("<form");

    assert.notEqual(welcomeIndex, -1, "welcome heading is rendered");
    assert.notEqual(formIndex, -1, "login form is rendered");
    assert.ok(
      welcomeIndex < formIndex,
      "welcome heading precedes the login form",
    );

    const formStart = login.indexOf("<form");
    const formEnd = login.indexOf("</form>", formStart);
    assert.ok(
      welcomeIndex < formStart && welcomeIndex < formEnd,
      "welcome heading is outside the login form",
    );
  });
});

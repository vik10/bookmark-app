import { expect, test } from "@playwright/test";

test("priority create and edit requests persist selected levels, and layout fits", async ({
  page,
}, testInfo) => {
  const createBodies: Array<Record<string, unknown>> = [];
  const updateBodies: Array<Record<string, unknown>> = [];
  let bookmarks = [
    {
      id: 1,
      title: "High bookmark",
      url: "https://example.com/high",
      description: "Important",
      priority: "high",
      is_read: false,
      is_owner: true,
      tags: [],
    },
    {
      id: 2,
      title: "Medium bookmark",
      url: "https://example.com/medium",
      description: "Normal",
      priority: "medium",
      is_read: false,
      is_owner: true,
      tags: [],
    },
    {
      id: 3,
      title: "Low bookmark",
      url: "https://example.com/low",
      description: "Someday",
      priority: "low",
      is_read: false,
      is_owner: true,
      tags: [],
    },
  ];

  await page.route("**/api/auth/me", async (route) => {
    await route.fulfill({
      json: {
        data: {
          isAuthenticated: true,
          user: { id: 7, name: "Test User", email: "test@example.com" },
        },
      },
    });
  });
  await page.route("**/api/tags", async (route) => {
    await route.fulfill({ json: { data: [] } });
  });
  await page.route("**/api/bookmarks**", async (route) => {
    const request = route.request();
    if (request.method() === "GET") {
      await route.fulfill({ json: { data: bookmarks } });
      return;
    }
    if (request.method() === "POST") {
      const body = request.postDataJSON();
      createBodies.push(body);
      bookmarks = [
        ...bookmarks,
        {
          id: 4,
          title: body.title,
          url: body.url,
          description: body.description ?? "",
          priority: body.priority,
          is_read: false,
          is_owner: true,
          tags: [],
        },
      ];
      await route.fulfill({ json: { data: { id: 4 } } });
      return;
    }
    if (request.method() === "PUT") {
      const body = request.postDataJSON();
      updateBodies.push(body);
      bookmarks = bookmarks.map((bookmark) =>
        request.url().endsWith("/3")
          ? { ...bookmark, priority: body.priority }
          : bookmark,
      );
      await route.fulfill({ json: { data: bookmarks.find((b) => b.id === 3) } });
      return;
    }
    await route.fallback();
  });

  await page.goto("/dashboard");
  await expect(page.getByText("High", { exact: true })).toBeVisible();
  await expect(page.getByText("Medium", { exact: true })).toBeVisible();
  await expect(page.getByText("Low", { exact: true })).toBeVisible();
  const lowCard = page
    .locator(".MuiCard-root")
    .filter({ has: page.getByRole("heading", { name: "Low bookmark" }) });
  const lowBadge = lowCard.getByLabel("Priority: Low");
  await expect(lowBadge).toBeVisible();
  const lowBadgeBox = await lowBadge.boundingBox();
  expect(lowBadgeBox).not.toBeNull();
  expect(lowBadgeBox!.x).toBeGreaterThanOrEqual(0);
  expect(lowBadgeBox!.x + lowBadgeBox!.width).toBeLessThanOrEqual(
    testInfo.project.use.viewport!.width,
  );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    ),
  ).toBe(false);
  await page.screenshot({
    path: `.zerovity/out/evidence/${testInfo.project.name}-priority-badges.png`,
    fullPage: true,
  });

  await page.getByRole("button", { name: "Create New Bookmark" }).click();
  const priority = page.getByRole("combobox", { name: "Priority" });
  await expect(priority).toContainText("Medium");
  await priority.click();
  await expect(page.getByRole("option", { name: "🔴 High" })).toBeVisible();
  await expect(page.getByRole("option", { name: "🟡 Medium" })).toBeVisible();
  await expect(page.getByRole("option", { name: "🟢 Low" })).toBeVisible();
  await page.getByRole("option", { name: "🔴 High" }).click();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    ),
  ).toBe(false);
  await page.screenshot({
    path: `.zerovity/out/evidence/${testInfo.project.name}-priority-form.png`,
    fullPage: true,
  });

  await page.getByRole("textbox", { name: "Title" }).fill("Created high");
  await page
    .getByRole("textbox", { name: "URL" })
    .fill("https://example.com/created");
  await page.getByRole("button", { name: "Save Bookmark" }).click();
  await expect.poll(() => createBodies.length).toBe(1);
  expect(createBodies[0]).toMatchObject({
    title: "Created high",
    url: "https://example.com/created",
    priority: "high",
  });
  await expect(page.getByLabel("Priority: High").first()).toBeVisible();

  await lowCard.getByRole("button", { name: "Edit" }).click();
  await expect(page.getByRole("combobox", { name: "Priority" })).toContainText(
    "Low",
  );
  const editPriority = page.getByRole("combobox", { name: "Priority" });
  await editPriority.click();
  await page.getByRole("option", { name: "🔴 High" }).click();
  await page.getByRole("button", { name: "Save Bookmark" }).click();
  await expect.poll(() => updateBodies.length).toBe(1);
  expect(updateBodies[0]).toMatchObject({ priority: "high" });
  await expect(lowCard.getByLabel("Priority: High")).toBeVisible();

});

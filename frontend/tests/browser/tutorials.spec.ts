import { expect, test } from "@playwright/test";

const welcomeText = "Welcome to Zerovity Factory vikasssss";

test("tutorials welcome remains fully visible without viewport overflow", async ({
  page,
}) => {
  await page.route("**/api/auth/me", (route) =>
    route.fulfill({
      contentType: "application/json",
      body: JSON.stringify({
        data: {
          isAuthenticated: true,
          user: { id: 1, name: "Test User", email: "test@example.com" },
        },
      }),
    }),
  );

  await page.goto("/tests/browser/tutorials.html");

  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);

    const header = page.getByRole("banner");
    const heading = page.getByRole("heading", { name: welcomeText });

    await expect(header).toBeVisible();
    await expect(heading).toBeVisible();
    await expect(page.getByText(welcomeText, { exact: true })).toHaveCount(1);

    const layout = await page.evaluate(() => {
      const headerElement = document.querySelector("header")!;
      const headingElement = document.querySelector("main h1")!;
      const headerRect = headerElement.getBoundingClientRect();
      const headingRect = headingElement.getBoundingClientRect();

      return {
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        pageWidth: document.documentElement.scrollWidth,
        headingLeft: headingRect.left,
        headingRight: headingRect.right,
        headingTop: headingRect.top,
        headingBottom: headingRect.bottom,
        headingClientHeight: headingElement.clientHeight,
        headingScrollHeight: headingElement.scrollHeight,
        headerBottom: headerRect.bottom,
      };
    });

    expect(layout.viewportWidth).toBe(viewport.width);
    expect(layout.viewportHeight).toBe(viewport.height);
    expect(layout.pageWidth).toBeLessThanOrEqual(viewport.width);
    expect(layout.headingLeft).toBeGreaterThanOrEqual(0);
    expect(layout.headingRight).toBeLessThanOrEqual(viewport.width);
    expect(layout.headingTop).toBeGreaterThanOrEqual(layout.headerBottom);
    expect(layout.headingBottom).toBeLessThanOrEqual(viewport.height);
    expect(layout.headingScrollHeight).toBeLessThanOrEqual(
      layout.headingClientHeight,
    );
  }
});

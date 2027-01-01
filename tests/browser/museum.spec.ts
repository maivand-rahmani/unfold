import { expect, test } from "@playwright/test";

test("the museum connects Atlas, indexed search, gallery, journeys, and the flagship", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /Unfold the invisible/i }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Find", exact: true }).click();
  await expect(page.getByTestId("readout")).toContainText("1618");
  await page.getByRole("link", { name: "Explore the Atlas" }).click();
  await page.getByRole("button", { name: "Databases" }).click();
  await page.getByRole("button", { name: "B+ trees" }).click();
  await expect(
    page.getByRole("link", { name: /Database Indexing/ }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Search", exact: true }).click();
  await page.getByRole("searchbox").fill("B+ trees");
  await expect(page.getByRole("status")).toHaveText("1 result");
  await page.getByRole("link", { name: "Library", exact: true }).click();
  await page.getByRole("button", { name: "Index", exact: true }).click();
  await page.getByLabel("Domain", { exact: true }).selectOption("Databases");
  await expect(
    page.getByRole("link", { name: /Database Indexing/ }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Journeys", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "The Architecture of Information" }),
  ).toBeVisible();
  await page.getByRole("link", { name: /Database Indexing/ }).click();
  await page.getByRole("button", { name: "The cost" }).click();
  await expect(page.getByRole("status")).toContainText("8 scan pages");
  await page.getByRole("button", { name: "Explore", exact: true }).click();
  await page.getByLabel("Query key").fill("7");
  await expect(page.getByRole("status")).toContainText("Key absent");
  await page.getByRole("button", { name: "Insert key 7" }).click();
  await expect(page.getByRole("status")).toContainText("Match found");
  await page.getByRole("button", { name: "Understand" }).click();
  await expect(page.getByText("CREATE INDEX", { exact: false })).toBeVisible();
  await page.getByRole("link", { name: "Unfold Library" }).click();
  await expect(
    page.getByRole("heading", { name: "Library", exact: true }),
  ).toBeVisible();
});

test("every exhibition opens and supports its own working exploration", async ({
  page,
}) => {
  await page.goto("/library");
  const targets = await page
    .locator("main a[href^='/lessons/']")
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")!));
  expect(targets.length).toBe(15);
  for (const href of targets) {
    await page.goto(href);
    await expect(page.locator("main h1")).toBeVisible();
    await page.getByRole("button", { name: "Explore", exact: true }).click();
    await expect(page.locator("main select").first()).toBeVisible();
    if (!href.endsWith("database-indexing")) {
      const next = page.getByRole("button", { name: "Next", exact: true });
      if (await next.isEnabled()) await next.click();
    }
    await page.getByRole("button", { name: "Understand", exact: true }).click();
    await expect(page.locator("main article")).toBeVisible();
    expect(
      await page.locator("body").evaluate((body) => body.scrollWidth),
    ).toBeLessThanOrEqual(page.viewportSize()!.width);
  }
});

test("linked concepts open the matching search", async ({ page }) => {
  await page.goto("/lessons/transformer");
  await page.getByRole("link", { name: "Softmax", exact: true }).click();
  await expect(page.getByRole("searchbox")).toHaveValue("Softmax");
  await expect(
    page.getByRole("link", { name: /Inside a Transformer/ }),
  ).toBeVisible();
});

test("with reduced motion the sculpture stands still and steps by keyboard", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByTestId("readout")).toContainText("1618");
  await expect(page.getByRole("button", { name: "Replay" })).toBeVisible();
  const scatter = page.getByRole("button", { name: "Scatter", exact: true });
  await scatter.focus();
  await page.keyboard.press("Enter");
  await expect(scatter).toHaveAttribute("aria-current", "step");
  await page.getByRole("button", { name: "Find another record" }).press("Enter");
  await expect(page.getByTestId("readout")).toContainText("1037");
});

test("the wall hangs every exhibition and the page never scrolls sideways", async ({
  page,
}) => {
  await page.goto("/");
  const wall = page.locator("#exhibitions a[href^='/lessons/']");
  await expect(wall).toHaveCount(15);
  for (const width of [320, page.viewportSize()!.width]) {
    await page.setViewportSize({ width, height: 700 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
});

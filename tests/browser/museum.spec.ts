import { expect, test } from "@playwright/test";

test("the museum connects Atlas, indexed search, gallery, journeys, and the flagship", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /Unfold the invisible/i }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Tree", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Tree", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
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
  await expect(page.getByRole("status")).toContainText("12 page reads");
  await page.getByRole("button", { name: "Explore", exact: true }).click();
  await page.getByLabel("Query key").fill("7");
  await page.getByRole("button", { name: "Show path" }).click();
  await expect(page.getByText("Key absent")).toBeVisible();
  await page.getByRole("button", { name: "Insert", exact: true }).click();
  await page.getByRole("button", { name: "Show path" }).click();
  await expect(page.getByText("Match found")).toBeVisible();
  await page.getByRole("button", { name: "Understand" }).click();
  await expect(page.getByText("CREATE UNIQUE INDEX", { exact: false })).toBeVisible();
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

test("linked concepts open the matching search and keyboard changes the sculpture form", async ({
  page,
}) => {
  await page.goto("/");
  const memory = page.getByRole("button", { name: "Memory", exact: true });
  await memory.focus();
  await page.keyboard.press("Enter");
  await expect(memory).toHaveAttribute("aria-pressed", "true");
  await page.goto("/lessons/transformer");
  await page.getByRole("link", { name: "Softmax", exact: true }).click();
  await expect(page.getByRole("searchbox")).toHaveValue("Softmax");
  await expect(
    page.getByRole("link", { name: /Inside a Transformer/ }),
  ).toBeVisible();
});

test("the sculpture leads into the exhibition it is showing", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Tree", exact: true }).click();
  await page.getByRole("link", { name: "Enter Trees" }).click();
  await expect(page).toHaveURL(/\/lessons\/trees$/);
});

test("reduced motion keeps a still sculpture with no playback control", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Pause" })).toHaveCount(0);
  await page.getByRole("button", { name: "Network", exact: true }).click();
  await expect(
    page.getByRole("link", { name: "Enter How the Internet Works" }),
  ).toBeVisible();
});

test("a learner predicts the path and sees why a wrong branch is wrong", async ({
  page,
}) => {
  await page.goto("/lessons/database-indexing");
  await page.getByRole("button", { name: "Explore", exact: true }).click();
  await page.getByRole("button", { name: "below 26" }).click();
  await expect(page.getByRole("status")).toContainText("Not that one");
  await page.getByRole("button", { name: "34 to 41" }).click();
  await page.getByRole("button", { name: "38 and up" }).click();
  await expect(page.getByText("Match found")).toBeVisible();
});

test("the film plays forward on its own", async ({ page }) => {
  await page.goto("/lessons/database-indexing");
  await page.getByRole("button", { name: "Play" }).click();
  await expect(page.getByRole("heading", { name: "The scan" })).toBeVisible({
    timeout: 9000,
  });
});

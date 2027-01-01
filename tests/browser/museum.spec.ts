import { expect, test, type Page } from "@playwright/test";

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
  await page.getByRole("button", { name: "Database Indexing", exact: true }).click();
  await expect(page).toHaveURL(/at=database-indexing/);
  await expect(page.getByText("B+ trees are the usual structure")).toBeVisible();
  await page.getByRole("link", { name: "Search", exact: true }).click();
  await page.getByRole("searchbox").fill("B+ trees");
  await expect(
    page.getByRole("link", { name: /B\+ trees in Database Indexing/ }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Library", exact: true }).click();
  await page.getByRole("button", { name: "Index", exact: true }).click();
  await page.getByLabel("Subject", { exact: true }).selectOption("Databases");
  await expect(
    page.getByRole("link", { name: /Database Indexing/ }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Journeys", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "The Architecture of Information" }),
  ).toBeVisible();
  await page
    .locator("#architecture-of-information")
    .getByRole("link", { name: /Database Indexing/ })
    .click();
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
  // The way out leads back to where the visitor came in.
  await page.getByRole("link", { name: "Journeys" }).click();
  await expect(page).toHaveURL(/journeys/);
  await page.getByRole("link", { name: "Library", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Library", exact: true }),
  ).toBeVisible();
  // The Library keeps the reader's filters.
  await expect(page.getByLabel("Subject", { exact: true })).toHaveValue(
    "Databases",
  );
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
    // The CPU opens on its new opening, with the full lesson behind it.
    if (href.endsWith("/cpu")) await earlierCpu(page);
    else await page.goto(href);
    await expect(page.locator("main h1")).toBeVisible();
    await page.getByRole("button", { name: "Explore", exact: true }).click();
    await expect(page.locator("main select").first()).toBeVisible();
    // These two have their own controls.
    if (!/database-indexing|cpu$/.test(href)) {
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
    page.getByRole("link", { name: /Softmax in Inside a Transformer/ }),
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

test("the homepage shows a selection, then Journeys and the Atlas", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.locator("#exhibitions a[href^='/lessons/']"),
  ).toHaveCount(6);
  await expect(page.locator("a[href^='/journeys#']")).toHaveCount(4);
  await expect(page.locator("a[href^='/atlas?land=']")).toHaveCount(5);
  for (const width of [320, page.viewportSize()!.width]) {
    await page.setViewportSize({ width, height: 700 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
});

test("the sculpture is drawn in 3D and turns by keyboard", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const sculpture = page.getByRole("group", {
    name: /records in three dimensions/,
  });
  await expect(sculpture).toBeVisible();
  const before = await sculpture.screenshot();
  await sculpture.press("ArrowLeft");
  expect((await sculpture.screenshot()).equals(before)).toBe(false);
  expect(errors).toEqual([]);
});

test("without WebGL the sculpture is still drawn, flat", async ({ page }) => {
  await page.addInitScript(() => {
    const real = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      kind: string,
    ) {
      return kind.startsWith("webgl") ? null : real.call(this, kind as "2d");
    } as typeof real;
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Find", exact: true }).click();
  await expect(page.getByTestId("readout")).toContainText("1618");
  await expect(page.getByRole("group", { name: /^128 records\./ })).toBeVisible();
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

/** The earlier version sits behind the new opening until that is approved. */
async function earlierCpu(page: Page) {
  await page.goto("/lessons/cpu");
  await page.getByRole("button", { name: "Do its job yourself" }).click();
  for (const name of [/Bread/, /Milk/, /Total/, /^Stop$/]) {
    const target = page.getByRole("button", { name });
    await expect(target).toBeEnabled();
    await target.click();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
  const next = page.getByRole("button", { name: /Next name|What are these|Now watch/ });
  for (let i = 0; i < 6; i++) await next.click();
  await page.getByRole("button", { name: "Raise the price" }).click();
  await page.getByRole("button", { name: "Let the CPU run it" }).click();
  await expect(page.getByRole("button", { name: /Total/ })).toContainText("6", { timeout: 10000 });
  await page.getByRole("button", { name: "Open the earlier version of this lesson" }).click();
}

test("the CPU runs, is edited and takes a learner's move", async ({ page }) => {
  await earlierCpu(page);
  await page.getByRole("button", { name: "Skip to the end" }).click();
  await expect(page.getByRole("status")).toContainText("Byte 14 holds 12");
  await page.getByRole("button", { name: "Explore", exact: true }).click();
  await page.getByLabel("Byte", { exact: true }).selectOption("12");
  await page.getByLabel("New value").fill("5");
  await page.getByRole("button", { name: "Write" }).click();
  await page.getByLabel("Byte", { exact: true }).selectOption("13");
  await page.getByLabel("New value").fill("6");
  await page.getByRole("button", { name: "Write" }).click();
  await page.getByRole("button", { name: "Run to the end" }).click();
  await expect(page.getByText("finish at 30. Done.")).toBeVisible();
  await page.getByRole("button", { name: "Restart" }).click();
  await page.getByRole("button", { name: "Be the control unit" }).click();
  await page.getByRole("button", { name: "PC sends an address to memory" }).click();
  await expect(page.getByRole("status")).toContainText("program counter holds 0");
});

test("the CPU is drawn in 3D, turns by keyboard and has a flat view", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await earlierCpu(page);
  const scene = page.getByRole("group", { name: /in three dimensions/ });
  await expect(scene.locator("canvas")).toBeVisible();
  await page.getByRole("button", { name: "One move" }).click();
  await scene.press("ArrowLeft");
  await page.getByRole("button", { name: "Reset view" }).click();
  await page.getByRole("button", { name: "Flat", exact: true }).click();
  await expect(scene).toHaveCount(0);
  await expect(page.getByRole("group", { name: /^Processor and memory\./ })).toBeVisible();
  expect(errors).toEqual([]);
});

test("the Atlas zooms, pans by drag and keyboard, and keeps the chosen place", async ({
  page,
}) => {
  await page.goto("/atlas");
  const atlas = page.getByRole("region", { name: "Atlas of computer science" });
  const map = atlas.locator("svg").first();
  const view = () => map.locator("g").first().getAttribute("transform");
  await expect(atlas).toHaveAttribute("data-level", /far|mid/);
  const start = await view();
  await page.getByRole("button", { name: "Zoom in" }).click();
  expect(await view()).not.toBe(start);
  const zoomed = await view();
  await map.focus();
  await page.keyboard.press("ArrowRight");
  expect(await view()).not.toBe(zoomed);
  const panned = await view();
  const box = (await map.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 - 120, box.y + box.height / 2 + 60, { steps: 5 });
  await page.mouse.up();
  expect(await view()).not.toBe(panned);
  await page.getByLabel("Travel to").selectOption("git");
  await expect(page).toHaveURL(/at=git/);
  await page.reload();
  await expect(page.getByRole("complementary", { name: "Chosen place" })).toContainText(
    "Git: A Time Machine",
  );
  await expect(atlas).toHaveAttribute("data-level", /mid|near/);
});

test("the Atlas goes from a territory to an exhibition to an idea and back", async ({
  page,
}) => {
  await page.goto("/atlas");
  const card = page.getByRole("complementary", { name: "Chosen place" });
  const trail = page.getByRole("navigation", { name: "Where you are on the map" });
  await page.getByRole("button", { name: "Territory: Structures" }).click();
  await expect(card).toContainText("Ways to arrange information");
  await card.getByRole("button", { name: "Trees", exact: true }).click();
  await expect(card).toContainText("It is used in");
  await expect(page).toHaveURL(/at=trees/);
  await page.getByLabel("Travel to").focus();
  await page.getByRole("button", { name: "Zoom in" }).click();
  await page.getByRole("button", { name: "Idea: Traversal" }).press("Enter");
  await expect(card).toContainText("A detail of Trees");
  await trail.getByRole("button", { name: "All computing" }).click();
  await page.getByRole("button", { name: "Shared idea: Keeping order" }).press("Enter");
  await expect(card).toContainText("Where you meet it");
  await card.getByRole("button", { name: "Trees", exact: true }).click();
  await expect(card).toContainText("Ideas it shares");
  await trail.getByRole("button", { name: "Structures" }).click();
  await expect(page).toHaveURL(/land=Structures/);
  await trail.getByRole("button", { name: "All computing" }).click();
  await expect(card).toHaveCount(0);
});

test("opening a lesson downloads no other lesson", async ({ page }) => {
  const scripts: Promise<string>[] = [];
  page.on("response", (response) => {
    if (response.url().endsWith(".js")) scripts.push(response.text());
  });
  await page.goto("/lessons/trees", { waitUntil: "networkidle" });
  const code = (await Promise.all(scripts)).join("");
  for (const other of ["Modelled worst case", "Three moves, repeated", "Jacquard loom"])
    expect(code).not.toContain(other);
});

test("leaving an exhibition returns to the same place in the museum", async ({ page }) => {
  await page.goto("/atlas?at=trees");
  await page.getByRole("link", { name: "Enter the exhibition" }).click();
  await page.getByRole("link", { name: "Atlas" }).click();
  await expect(page).toHaveURL(/atlas\?at=trees/);

  await page.goto("/library?view=index");
  await page.getByRole("link", { name: /Inside a Transformer/ }).scrollIntoViewIfNeeded();
  const before = await page.evaluate(() => window.scrollY);
  await page.getByRole("link", { name: /Inside a Transformer/ }).click();
  await page.getByRole("link", { name: "Library" }).click();
  await expect(page).toHaveURL(/view=index/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThanOrEqual(before - 5);
});

test("the museum pages hold together right to left", async ({ page }) => {
  for (const path of ["/journeys", "/library", "/search", "/lessons/trees"]) {
    await page.goto(path);
    await page.evaluate(() => (document.documentElement.dir = "rtl"));
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      path,
    ).toBeLessThanOrEqual(page.viewportSize()!.width);
  }
});

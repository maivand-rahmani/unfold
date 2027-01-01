// A lesson is one folder and one line in the registry. See docs/architecture.md.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { test } from "node:test";
import { generated } from "../scripts/register-lessons.mjs";
import { lessons } from "../src/content/catalog.ts";

const registry: string[] = JSON.parse(readFileSync("src/lessons/registry.json", "utf8"));

test("every lesson folder is registered once", () => {
  const folders = readdirSync("src/lessons").filter((name) =>
    statSync(`src/lessons/${name}`).isDirectory(),
  );
  assert.deepEqual([...registry].sort(), folders.sort());
});

test("every lesson keeps its entry, metadata and cover in its folder", () => {
  for (const slug of registry)
    for (const file of ["index.tsx", "metadata.ts", "cover.tsx"])
      assert.ok(existsSync(`src/lessons/${slug}/${file}`), `${slug} lacks ${file}`);
  assert.deepEqual(lessons.map((lesson) => lesson.slug), registry);
});

test("the generated registration is up to date", () => {
  for (const [path, text] of Object.entries(generated))
    assert.equal(readFileSync(path, "utf8"), text, `Run npm run register`);
});

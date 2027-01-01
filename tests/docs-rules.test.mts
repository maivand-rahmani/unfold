// Rules from the docs that a machine can check. See the table in AGENTS.md.
// A failure means the lesson or the code is wrong, not the rule.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const root = "src/lessons";
const filesIn = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? filesIn(path) : [path];
  });
const slugs = readdirSync(root).filter((name) =>
  statSync(join(root, name)).isDirectory(),
);

for (const slug of slugs) {
  const files = filesIn(join(root, slug))
    .filter((path) => /\.(tsx?|mdx?)$/.test(path))
    .map((path) => [path, readFileSync(path, "utf8")] as const);

  test(`${slug} cites a source`, () => {
    assert.ok(
      files.some(([, text]) => /https:\/\//.test(text)),
      `${slug} has no source link. docs/vision.md: "Cite credible sources".`,
    );
  });

  test(`${slug} stands on its own`, () => {
    for (const [path, text] of files) {
      for (const [, from] of text.matchAll(/(?:from|import\()\s*["']([^"']+)["']/g)) {
        assert.doesNotMatch(
          from,
          /(^@\/|(\.\.\/)+)(app|views|widgets|content|lessons)\//,
          `${path} imports ${from}. docs/architecture.md: lessons depend on neither each other nor the platform.`,
        );
        if (from.startsWith("../"))
          assert.ok(
            !slugs.includes(from.split("/")[1]),
            `${path} imports another lesson: ${from}`,
          );
      }
    }
  });
}

test("lessons are only loaded through their generated lazy entry", () => {
  for (const path of filesIn("src").filter((p) => /\.tsx?$/.test(p))) {
    if (path.startsWith("src/lessons") || path.startsWith("src/content/generated")) continue;
    assert.doesNotMatch(
      readFileSync(path, "utf8"),
      /["'](@\/|(\.\.\/)+)lessons\/[\w-]+["']/,
      `${path} imports a lesson directly. docs/architecture.md: load heavy lesson code only when needed.`,
    );
  }
});

// Platform layers, highest first. A layer may import only from layers below it.
const layers = ["app", "views", "widgets", "features", "entities", "shared"];

test("lower layers do not import higher ones", () => {
  for (const [index, layer] of layers.entries()) {
    if (!existsSync(join("src", layer))) continue;
    const higher = layers.slice(0, index);
    for (const path of filesIn(join("src", layer)).filter((p) => /\.tsx?$/.test(p)))
      for (const [, from] of readFileSync(path, "utf8").matchAll(/(?:from|import\()\s*["']([^"']+)["']/g))
        assert.ok(
          !higher.some((name) => new RegExp(`^(@/|(\\.\\./)+)${name}/`).test(from)),
          `${path} imports ${from}. docs/architecture.md: lower layers never import platform composition above them.`,
        );
  }
});

test("styles follow the writing direction", () => {
  const physical = /(margin|padding|border)-(left|right)|text-align:\s*(left|right)|^\s*(left|right):/;
  const found = filesIn("src")
    .filter((path) => path.endsWith(".css"))
    .flatMap((path) =>
      readFileSync(path, "utf8")
        .split("\n")
        .map((line, n) => [line, `${path}:${n + 1}`] as const)
        .filter(([line]) => physical.test(line) && !line.includes("/* physical */"))
        .map(([, where]) => where),
    );
  assert.deepEqual(found, [], "docs/vision.md: support right-to-left. Use logical properties, or mark a geometric position /* physical */.");
});

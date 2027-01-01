// Rules from the docs that a machine can check. See the table in AGENTS.md.
// A failure means the lesson or the code is wrong, not the rule.
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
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

// "Working code" is only working if it runs and prints what it says it prints.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

for (const slug of readdirSync("src/lessons")) {
  const path = `src/lessons/${slug}/understand.tsx`;
  if (!existsSync(path)) continue;
  const code = readFileSync(path, "utf8").match(/const code = `([\s\S]*?)`;/)?.[1];
  if (!code) continue;
  test(`${slug}: the code in Understand prints what it says`, () => {
    const printed: string[] = [];
    new Function("console", code)({ log: (value: unknown) => printed.push(String(value)) });
    const promised = [...code.matchAll(/\/\/ → (.*)$/gm)].map((match) => match[1]);
    assert.ok(promised.length > 0);
    assert.deepEqual(printed, promised);
  });
}

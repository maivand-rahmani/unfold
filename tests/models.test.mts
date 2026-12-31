import { test } from "node:test";
import assert from "node:assert/strict";
import { mergeLine } from "../src/lessons/git/model.ts";
import { predict } from "../src/lessons/neural-networks/model.ts";
import { attention } from "../src/lessons/transformer/model.ts";
import { exhibit as schedule } from "../src/lessons/operating-systems/model.ts";

test("three-way comparison detects a true overlap", () => {
  assert.equal(mergeLine("old", "new", "old"), "new");
  assert.equal(mergeLine("old", "old", "new"), "new");
  assert.equal(mergeLine("old", "same", "same"), "same");
  assert.equal(mergeLine("old", "left", "right"), null);
});

test("network activation clamps negatives and softmax respects causal masking", () => {
  assert.deepEqual(predict(2, 1, -2).hidden, [0, 0]);
  assert.equal(predict(2, 1, -2).probability, 0.5);
  assert.ok(predict(2, 1, 2).probability > 0.9);
  const masked = attention([1, 1], true, 1);
  assert.equal(masked.weights[2], 0);
  assert.ok(Math.abs(masked.weights.reduce((a, b) => a + b, 0) - 1) < 1e-12);
  assert.equal(masked.output[0], 1);
});

test("round robin uses the whole burst without running a job past its quantum", () => {
  const end = schedule.frames([2, 4]).at(-1)!;
  assert.equal(end.cells.at(-1)?.label.split("–")[1], "12");
  assert.ok(
    end.cells.every(({ label }) => {
      const [start, finish] = label.split("–").map(Number);
      return finish > start && finish - start <= 2;
    }),
  );
});

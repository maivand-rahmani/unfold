import { test } from "node:test";
import assert from "node:assert/strict";
import { sortTrace } from "../src/lessons/sorting/model.ts";

test("both sorts preserve duplicate values and adapt to sorted input", () => {
  for (const insertion of [false, true]) {
    assert.deepEqual(
      sortTrace([4, 1, 4, -2, 0], insertion).values,
      [-2, 0, 1, 4, 4],
    );
    const sorted = sortTrace([1, 2, 3, 4], insertion);
    assert.equal(sorted.comparisons, 3);
    assert.equal(sorted.swaps, 0);
  }
});

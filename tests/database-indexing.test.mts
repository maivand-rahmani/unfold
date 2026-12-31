import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildIndex,
  lookupIndex,
  records,
  scanTable,
} from "../src/lessons/database-indexing/model.ts";

test("index and scan agree across every query, including insertion and misses", () => {
  for (const size of [16, 32, 64]) {
    for (const keys of [records(size), [...records(size), 7]]) {
      const levels = buildIndex(keys);
      for (let key = 0; key <= size * 2 + 1; key++) {
        const scan = scanTable(keys, key);
        const indexed = lookupIndex(levels[0][0], key);
        assert.equal(indexed.found, keys.includes(key));
        assert.equal(indexed.found, scan.found);
        assert.equal(indexed.visited.length, levels.length);
      }
    }
  }
  assert.ok(
    scanTable(records(32), 8).reads >
      lookupIndex(buildIndex(records(32))[0][0], 8).visited.length + 1,
  );
});

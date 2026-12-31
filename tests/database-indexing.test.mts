import { test } from "node:test";
import assert from "node:assert/strict";
import {
  MAX_CHILDREN,
  MAX_KEYS,
  createIndex,
  insert,
  keysUnder,
  levels,
  lookup,
  rangeCost,
  records,
  scanTable,
  type Node,
} from "../src/lessons/database-indexing/model.ts";

function check(node: Node, isRoot: boolean) {
  if (!node.children.length) {
    assert.ok(node.keys.length <= MAX_KEYS);
    assert.ok(isRoot || node.keys.length >= MAX_KEYS / 2);
    return;
  }
  assert.ok(node.children.length <= MAX_CHILDREN);
  assert.ok(node.children.length >= 2);
  assert.equal(node.keys.length, node.children.length - 1);
  node.keys.forEach((separator, i) => {
    assert.ok(Math.max(...keysUnder(node.children[i])) < separator);
    assert.ok(Math.min(...keysUnder(node.children[i + 1])) >= separator);
  });
  node.children.forEach((child) => check(child, false));
}

test("the tree stays balanced and ordered through every insertion", () => {
  for (const size of [16, 24, 32, 64]) {
    let index = createIndex(records(size));
    const keys = new Set(records(size));
    for (let i = 0; i < 80; i++) {
      const key = (i * 37) % 151;
      index = insert(index, key).index;
      keys.add(key);
      check(index.root, true);
      assert.deepEqual(
        keysUnder(index.root),
        [...keys].sort((a, b) => a - b),
      );
      const depth = levels(index.root).length;
      assert.equal(lookup(index.root, key).steps.length, depth);
      const ids = levels(index.root).flat().map((node) => node.id);
      assert.equal(new Set(ids).size, ids.length);
    }
  }
});

test("index and scan agree on hits and misses", () => {
  const keys = records(32);
  const index = createIndex(keys);
  for (let key = 0; key <= 66; key++) {
    assert.equal(lookup(index.root, key).found, keys.includes(key));
    assert.equal(scanTable(keys, key).found, keys.includes(key));
  }
});

test("inserting an existing key writes nothing and splits nothing", () => {
  const index = createIndex(records(16));
  const again = insert(index, 8);
  assert.deepEqual(again.splits, []);
  assert.deepEqual(again.index, index);
});

test("an index helps a narrow range and loses to a scan on a wide one", () => {
  const keys = records(64);
  const index = createIndex(keys);
  const narrow = rangeCost(index, keys, 8, 10);
  const wide = rangeCost(index, keys, 2, 128);
  assert.ok(narrow.index < narrow.scan);
  assert.ok(wide.index > wide.scan);
});

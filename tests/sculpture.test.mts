import assert from "node:assert/strict";
import { test } from "node:test";
import {
  COUNT,
  MARKED,
  forms,
  shortestRoute,
} from "../src/widgets/living-sculpture/model.ts";

test("every form keeps all 63 elements and ends its route on the marked one", () => {
  for (const form of forms) {
    assert.equal(form.positions.length, COUNT);
    assert.equal(form.route.at(-1), MARKED);
    for (let i = 1; i < form.route.length; i++) {
      const [a, b] = [form.route[i - 1], form.route[i]];
      assert.ok(
        form.links.some((l) => l.includes(a) && l.includes(b)),
        `${form.id} route uses a missing link`,
      );
    }
  }
});

test("captions match the models: one step, five choices, a connected network", () => {
  const [memory, tree, network] = forms;
  assert.equal(memory.route.length, 1);
  assert.equal(tree.route.length, 6);
  for (let i = 1; i < COUNT; i++)
    assert.ok(shortestRoute(network.links, 0, i).length > 1);
});

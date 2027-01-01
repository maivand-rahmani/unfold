import { test } from "node:test";
import assert from "node:assert/strict";
import {
  boot,
  byte,
  instruction,
  programs,
  run,
} from "../src/lessons/cpu/model.ts";

const final = (memory: number[]) => run(memory).at(-1)!.after;

test("the programs compute what they claim", () => {
  const product = final(programs["Multiply 3 × 4"]);
  assert.equal(product.memory[14], 12);
  assert.equal(product.count, 29);
  assert.equal(product.halted, true);
  assert.equal(final(programs["Add two numbers"]).memory[14], 12);
});

test("the self-rewriting program loads a different byte the second time", () => {
  const steps = run(programs["Rewrite itself"]);
  const written = steps.filter((s) => s.to === "mem:14").map((s) => s.carries);
  assert.deepEqual(written, ["10", "20"]);
  const end = steps.at(-1)!.after;
  assert.equal(end.halted, true);
  assert.equal(end.memory[0], byte("LOAD", 14));
});

test("arithmetic wraps at a byte and an unknown instruction stops", () => {
  const memory = [byte("SUB", 15), 0, ...Array(13).fill(0), 1];
  assert.equal(instruction(boot(memory)).at(-1)!.after.acc, 255);
  assert.equal(final([255, ...Array(15).fill(0)]).halted, true);
});

test("both challenges can be done", () => {
  const thirty = programs["Multiply 3 × 4"].with(12, 5).with(13, 6);
  assert.equal(final(thirty).memory[14], 30);
  const forever = programs["Multiply 3 × 4"].with(15, 0);
  assert.equal(final(forever).halted, false);
});

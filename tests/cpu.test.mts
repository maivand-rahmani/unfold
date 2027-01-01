import { test } from "node:test";
import assert from "node:assert/strict";
import { alu, fullAdder, nandSwitches, settle, type Bit } from "../src/lessons/cpu/sim/logic.ts";
import { boot, compile, encode, programs, run } from "../src/lessons/cpu/sim/machine.ts";
import { cache, pipeline, speedup } from "../src/lessons/cpu/sim/speed.ts";

const bits: Bit[] = [0, 1];

test("four transistors make a NAND without shorting or floating", () => {
  for (const a of bits)
    for (const b of bits) {
      const s = nandSwitches(a, b);
      assert.equal(s.out, a && b ? 0 : 1);
      assert.notEqual(s.toPower, s.toGround);
    }
});

test("nine NANDs add one column", () => {
  for (const a of bits)
    for (const b of bits)
      for (const c of bits) {
        const { sum, carry } = fullAdder(a, b, c);
        assert.equal(carry * 2 + sum, a + b + c);
      }
});

test("the ALU agrees with arithmetic on every pair of bytes", () => {
  for (let a = 0; a < 256; a++)
    for (let b = 0; b < 256; b++) {
      assert.equal(alu("ADD", a, b).value, (a + b) & 255);
      assert.equal(alu("SUB", a, b).value, (a - b) & 255);
    }
  assert.equal(alu("AND", 12, 10).value, 8);
  assert.equal(alu("OR", 12, 10).value, 14);
});

test("the adder settles on the right answer, later when the carry travels far", () => {
  for (const [a, b] of [[5, 3], [255, 1], [0, 0], [170, 85]])
    assert.equal(settle(a, b).history.at(-1), (a + b) & 255);
  assert.ok(settle(255, 1).settledAt > settle(5, 3).settledAt);
  assert.ok(settle(5, 3).settledAt > settle(4, 1).settledAt);
});

const end = (memory: number[]) => run(boot(memory)).at(-1)!.after;

test("the programs compute what the lesson says", () => {
  const sum = end(programs["5 + 3"]);
  assert.equal(sum.memory[13], 8);
  assert.ok(sum.halted);
  const count = end(programs["Count down from 3"]);
  assert.equal(count.memory[13], 0);
  assert.ok(count.halted);
  assert.equal(end(compile("9 - 4")!).memory[13], 5);
  assert.equal(compile("nine minus four"), null);
});

test("a program that jumps to itself is cut off, not run forever", () => {
  const steps = run(boot([encode("JUMP", 0), ...Array(15).fill(0)]), 10);
  assert.equal(steps.at(-1)!.after.halted, false);
});

test("pipelines overlap, jumps cost them, caches like neighbours, cores hit a ceiling", () => {
  const straight = [false, false, false, false];
  assert.equal(pipeline(straight, false).cycles, 12);
  assert.equal(pipeline(straight, true).cycles, 6);
  assert.equal(pipeline([false, true, false, false], true).cycles, 8);
  assert.equal(cache([0, 1, 2, 3, 4, 5, 6, 7]).hits, 6);
  assert.equal(cache([0, 16, 0, 16, 0, 16]).hits, 0);
  assert.ok(speedup(0.2, 1000) < 5);
});

test("each laboratory problem can be solved, and a constant answer cannot pass", async () => {
  const { challenges, judge } = await import("../src/lessons/cpu/sim/challenges.ts");
  for (const challenge of challenges) {
    const memory = Array.from({ length: 16 }, (_, i) => challenge.solution[i] ?? 0);
    assert.ok(judge(challenge, memory).every((r) => r.ok), challenge.name);
    assert.ok(!judge(challenge, Array(16).fill(0)).every((r) => r.ok));
  }
});

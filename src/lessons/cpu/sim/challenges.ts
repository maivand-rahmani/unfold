/** Problems the lesson never showed, judged by running the learner's program. */
import { boot, encode, run } from "./machine.ts";

export type Challenge = {
  name: string;
  task: string;
  hint: string;
  /** Boxes the checker fills before running, and what box 13 must then hold. */
  cases: { input: Record<number, number>; want: number }[];
  /** One solution, used by the tests. */
  solution: number[];
};

const pairs: [number, number, number][] = [
  [5, 3, 9],
  [20, 7, 4],
  [100, 55, 1],
];

export const challenges: Challenge[] = [
  {
    name: "Double it",
    task: "Put twice the number in box 14 into box 13. The machine has no instruction for doubling.",
    hint: "Both hands can hold the same box.",
    cases: pairs.map(([x]) => ({ input: { 14: x }, want: (x * 2) & 255 })),
    solution: [encode("LOADA", 14), encode("LOADB", 14), encode("ADD"), encode("STORE", 13)],
  },
  {
    name: "Three numbers",
    task: "Add boxes 12, 14 and 15, and put the total in box 13.",
    hint: "After one ADD the subtotal is in A. B is free to be loaded again.",
    cases: pairs.map(([x, y, z]) => ({ input: { 12: z, 14: x, 15: y }, want: (x + y + z) & 255 })),
    solution: [encode("LOADA", 14), encode("LOADB", 15), encode("ADD"), encode("LOADB", 12), encode("ADD"), encode("STORE", 13)],
  },
  {
    name: "Times four",
    task: "Put four times box 14 into box 13.",
    hint: "An answer written to memory can be loaded again. Doubling twice is times four.",
    cases: pairs.map(([x]) => ({ input: { 14: x }, want: (x * 4) & 255 })),
    solution: [encode("LOADA", 14), encode("LOADB", 14), encode("ADD"), encode("STORE", 13), encode("LOADB", 13), encode("ADD"), encode("STORE", 13)],
  },
];

/** Runs the program in `memory` against every case. Boxes a case names are set by it. */
export function judge(challenge: Challenge, memory: number[]) {
  return challenge.cases.map(({ input, want }) => {
    const filled = memory.map((value, i) => (i === 13 ? 0 : (input[i] ?? value)));
    const last = run(boot(filled)).at(-1)!.after;
    return { input, want, got: last.memory[13], ok: last.halted && last.memory[13] === want };
  });
}

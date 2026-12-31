import {
  numbers,
  scene,
  type Exhibition,
  type Frame,
} from "../../shared/exhibition-model.ts";

export const exhibit: Exhibition = {
  visual: "stack",
  controls: [numbers("Factorial argument", 4, [0, 1, 3, 4, 6])],
  frames([n]) {
    const stack: number[] = [];
    const frames: Frame[] = [];
    function snapshot(title: string, detail: string) {
      const cells: [string, number | string][] = [...stack]
        .reverse()
        .map((value, index) => [
          index === 0 ? "Top" : `Caller ${index}`,
          `factorial(${value})`,
        ]);
      frames.push(
        scene(title, detail, cells.length ? cells : [["Stack", "Empty"]], [0]),
      );
    }
    function factorial(value: number): number {
      stack.push(value);
      snapshot(
        `Call factorial(${value})`,
        value === 0
          ? "The base case returns 1."
          : `Wait for factorial(${value - 1}) before multiplying.`,
      );
      const result = value === 0 ? 1 : value * factorial(value - 1);
      stack.pop();
      snapshot(
        `Return ${result}`,
        `factorial(${value}) is complete. Its frame is released.`,
      );
      return result;
    }
    factorial(n);
    return frames;
  },
  notes: [
    [
      "A smaller subproblem",
      "For nonnegative integers, n! = n × (n−1)! when n is positive, and 0! = 1. Subtracting one on each call eventually reaches the base case.",
    ],
    [
      "Suspended calls",
      "A call frame retains the value of n while the next call runs. Returning resumes the caller with a value. Even terminating recursion can exceed a real runtime’s stack limit for a large input.",
    ],
  ],
};

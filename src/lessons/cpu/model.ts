import {
  numbers,
  scene,
  type Exhibition,
} from "../../shared/exhibition-model.ts";

export const exhibit: Exhibition = {
  visual: "machine",
  controls: [
    numbers("Loaded value", 4, [1, 4, 9]),
    numbers("Addend", 3, [0, 3, 8]),
  ],
  frames([value, addend]) {
    const program = [
      { name: `LOAD ${value}`, result: value },
      { name: `ADD ${addend}`, result: value + addend },
      { name: "STORE", result: value + addend },
    ];
    let accumulator = 0;
    let memory = "—";
    return program.flatMap(({ name, result }, pc) => {
      const state = (
        counter: number,
        instruction: string,
        register: number,
        output: string,
      ): [string, string | number][] => [
        ["PC", counter],
        ["Instruction register", instruction],
        ["Accumulator", register],
        ["Output memory", output],
      ];
      const fetch = scene(
        "Fetch",
        `Read instruction ${pc} at the program counter and advance to ${pc + 1}.`,
        state(pc + 1, name, accumulator, memory),
        [0, 1],
      );
      const decode = scene(
        "Decode",
        `The control unit identifies the ${name.split(" ")[0]} operation.`,
        state(pc + 1, name, accumulator, memory),
        [1],
      );
      accumulator = result;
      if (pc === 2) memory = String(result);
      return [
        fetch,
        decode,
        scene(
          "Execute",
          pc === 2
            ? `Write ${result} to output memory.`
            : `Update the accumulator to ${result}.`,
          state(pc + 1, name, accumulator, memory),
          [pc === 2 ? 3 : 2],
        ),
      ];
    });
  },
  notes: [
    [
      "The program counter",
      "The program counter names the next instruction to fetch. A branch can replace that address instead of continuing to the next instruction.",
    ],
    [
      "Registers and memory",
      "Registers hold small amounts of data close to execution. This model has one accumulator and one output slot. Modern implementations may pipeline, execute out of order, and use many registers.",
    ],
  ],
};

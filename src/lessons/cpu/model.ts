/**
 * An eight-bit teaching machine with sixteen bytes of memory. An instruction is
 * one byte: the top four bits say what to do, the bottom four say where.
 */
export const OPS = ["HALT", "LOAD", "ADD", "SUB", "STORE", "JUMP", "JNZ"] as const;
export type Op = (typeof OPS)[number];

export const byte = (op: Op, address = 0) => OPS.indexOf(op) * 16 + address;
export const decode = (value: number) => ({
  op: OPS[value >> 4] as Op | undefined,
  address: value & 15,
});
export const bits = (value: number) => value.toString(2).padStart(8, "0");
export const describe = (value: number) => {
  const { op, address } = decode(value);
  if (!op) return "no such instruction";
  return op === "HALT" ? "HALT" : `${op} ${address}`;
};

export type Part = "pc" | "ir" | "decoder" | "acc" | "alu" | `mem:${number}`;
export type Machine = {
  memory: number[];
  pc: number;
  ir: number | null;
  acc: number;
  /** What the decoder and the arithmetic unit are showing. */
  decoded: string;
  sum: string;
  /** Instructions begun so far. */
  count: number;
  halted: boolean;
};
export type Step = {
  phase: "Fetch" | "Decode" | "Execute";
  /** Where a value travels. Equal ends mean something changes in place. */
  from: Part;
  to: Part;
  carries: string;
  /** What the control unit did, in general terms. */
  move: string;
  text: string;
  after: Machine;
};

export const boot = (memory: number[]): Machine => ({
  memory,
  pc: 0,
  ir: null,
  acc: 0,
  decoded: "",
  sum: "",
  count: 0,
  halted: false,
});

export const moves = {
  address: "PC sends an address to memory",
  instruction: "Memory sends a byte to the instruction register",
  advance: "PC counts up by one",
  decode: "The instruction register is decoded",
  load: "Memory sends a value to the accumulator",
  operand: "Memory sends a value to the arithmetic unit",
  result: "The arithmetic unit returns a result",
  store: "The accumulator writes into memory",
  jump: "The address replaces the program counter",
  stay: "The program counter is left alone",
  halt: "The clock stops",
};

/** Every movement needed to carry out the one instruction at PC. */
export function instruction(start: Machine): Step[] {
  const steps: Step[] = [];
  let machine = start;
  const push = (
    phase: Step["phase"],
    from: Part,
    to: Part,
    carries: string | number,
    move: string,
    text: string,
    change: Partial<Machine> = {},
  ) => {
    machine = { ...machine, ...change };
    steps.push({ phase, from, to, carries: String(carries), move, text, after: machine });
  };

  const at = start.pc;
  const value = start.memory[at];
  const cell = `mem:${at}` as const;
  push("Fetch", "pc", cell, at, moves.address,
    `The program counter holds ${at}. That address goes to memory.`,
    { count: start.count + 1, decoded: "", sum: "" });
  push("Fetch", cell, "ir", value, moves.instruction,
    `Memory answers with the byte at ${at}: ${value}. It lands in the instruction register.`,
    { ir: value });
  push("Fetch", "pc", "pc", "+1", moves.advance,
    "The program counter moves on, before anything else happens.",
    { pc: (at + 1) % 16 });

  const { op, address } = decode(value);
  const target = `mem:${address}` as const;
  push("Decode", "ir", "decoder", bits(value).slice(0, 4), moves.decode,
    op
      ? `The top four bits mean ${op}. The bottom four mean ${address}.`
      : `The top four bits of ${value} are not an instruction this machine knows.`,
    { decoded: describe(value) });

  if (!op || op === "HALT") {
    push("Execute", "decoder", "decoder", "", moves.halt,
      "Nothing left to do. The machine stops.", { halted: true });
  } else if (op === "LOAD") {
    const operand = machine.memory[address];
    push("Execute", target, "acc", operand, moves.load,
      `Copy byte ${address}, which is ${operand}, into the accumulator.`,
      { acc: operand });
  } else if (op === "ADD" || op === "SUB") {
    const operand = machine.memory[address];
    const result = (machine.acc + (op === "ADD" ? operand : -operand) + 256) % 256;
    const sum = `${machine.acc} ${op === "ADD" ? "+" : "−"} ${operand}`;
    push("Execute", target, "alu", operand, moves.operand,
      `Byte ${address} goes to the arithmetic unit, next to the accumulator.`,
      { sum });
    push("Execute", "alu", "acc", result, moves.result,
      `${sum} = ${result}. The result replaces the accumulator.`,
      { acc: result });
  } else if (op === "STORE") {
    const memory = machine.memory.with(address, machine.acc);
    push("Execute", "acc", target, machine.acc, moves.store,
      `Write ${machine.acc} into byte ${address}.`, { memory });
  } else if (op === "JUMP" || machine.acc !== 0) {
    push("Execute", "ir", "pc", address, moves.jump,
      op === "JUMP"
        ? `Jump: the program counter becomes ${address}.`
        : `The accumulator is not zero, so the program counter becomes ${address}. This is a loop.`,
      { pc: address });
  } else {
    push("Execute", "pc", "pc", "", moves.stay,
      "The accumulator is zero, so there is no jump. The loop is over.");
  }
  return steps;
}

/** Runs until HALT, or gives up after `limit` instructions. */
export function run(memory: number[], limit = 200): Step[] {
  const steps: Step[] = [];
  let machine = boot(memory);
  while (!machine.halted && machine.count < limit) {
    const next = instruction(machine);
    steps.push(...next);
    machine = next.at(-1)!.after;
  }
  return steps;
}

const fill = (program: number[], data: Record<number, number> = {}) =>
  Array.from({ length: 16 }, (_, i) => data[i] ?? program[i] ?? 0);

export const programs = {
  "Multiply 3 × 4": fill(
    [
      byte("LOAD", 14),
      byte("ADD", 12),
      byte("STORE", 14),
      byte("LOAD", 13),
      byte("SUB", 15),
      byte("STORE", 13),
      byte("JNZ", 0),
      byte("HALT"),
    ],
    { 12: 3, 13: 4, 15: 1 },
  ),
  "Add two numbers": fill(
    [byte("LOAD", 12), byte("ADD", 13), byte("STORE", 14), byte("HALT")],
    { 12: 7, 13: 5 },
  ),
  // Adds 1 to its own first instruction, so the next pass loads another byte.
  "Rewrite itself": fill(
    [
      byte("LOAD", 12),
      byte("STORE", 14),
      byte("LOAD", 0),
      byte("ADD", 15),
      byte("STORE", 0),
      byte("LOAD", 11),
      byte("SUB", 15),
      byte("STORE", 11),
      byte("JNZ", 0),
      byte("HALT"),
    ],
    { 11: 2, 12: 10, 13: 20, 15: 1 },
  ),
};

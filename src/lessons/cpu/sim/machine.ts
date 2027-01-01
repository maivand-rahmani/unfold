/**
 * A teaching machine: 8-bit words, 16 bytes of memory, two data registers.
 * An instruction is one byte, four bits for what to do and four for where.
 * Every instruction is broken into the switches the control unit turns on.
 */
import { alu, binary, type AluOp } from "./logic.ts";

export const OPS = ["HALT", "LOADA", "LOADB", "ADD", "SUB", "STORE", "JUMP", "JZERO", "AND", "OR"] as const;
export type Op = (typeof OPS)[number];
const TAKES_ADDRESS: Op[] = ["LOADA", "LOADB", "STORE", "JUMP", "JZERO"];

export const encode = (op: Op, address = 0) => OPS.indexOf(op) * 16 + (address & 15);
export const decode = (byte: number) => ({
  op: OPS[byte >> 4] as Op | undefined,
  address: byte & 15,
});

export function assembly(byte: number) {
  const { op, address } = decode(byte);
  if (!op) return "(not an instruction)";
  const name = op === "LOADA" ? "LOAD A," : op === "LOADB" ? "LOAD B," : op === "STORE" ? "STORE A," : op;
  return TAKES_ADDRESS.includes(op) ? `${name} [${address}]` : name;
}

export type Place = "pc" | "memory" | "ir" | "control" | "a" | "b" | "alu";
export type Kind = "address" | "instruction" | "data" | "control";

export type State = {
  memory: number[];
  pc: number;
  ir: number | null;
  a: number;
  b: number;
  zero: boolean;
  halted: boolean;
};

export type Micro = {
  phase: "Fetch" | "Decode" | "Execute";
  /** The control lines that are on during this step. */
  signals: string[];
  from: Place;
  to: Place;
  kind: Kind;
  value: number | null;
  /** The memory byte being read or written. */
  address: number | null;
  text: string;
  before: State;
  after: State;
};

export const boot = (memory: number[]): State => ({
  memory,
  pc: 0,
  ir: null,
  a: 0,
  b: 0,
  zero: false,
  halted: false,
});

/** The micro-steps of the one instruction at PC. */
export function instruction(start: State): Micro[] {
  const steps: Micro[] = [];
  let state = start;
  const push = (
    phase: Micro["phase"],
    signals: string[],
    [from, to]: [Place, Place],
    kind: Kind,
    value: number | null,
    text: string,
    change: Partial<State> = {},
    address: number | null = null,
  ) => {
    const before = state;
    state = { ...state, ...change };
    steps.push({ phase, signals, from, to, kind, value, address, text, before, after: state });
  };

  const at = start.pc;
  const byte = start.memory[at];
  push("Fetch", ["PC out", "memory read"], ["pc", "memory"], "address", at,
    `The program counter holds ${at}, so the core asks memory for address ${at}.`, {}, at);
  push("Fetch", ["memory read", "IR load"], ["memory", "ir"], "instruction", byte,
    `Memory answers with the byte at ${at}: ${binary(byte)}. The instruction register keeps it.`, { ir: byte }, at);
  push("Fetch", ["PC count"], ["pc", "pc"], "control", (at + 1) & 15,
    "The program counter counts up, ready for the next instruction.", { pc: (at + 1) & 15 });

  const { op, address } = decode(byte);
  push("Decode", ["decode"], ["ir", "control"], "instruction", byte,
    op
      ? `The control unit reads the first four bits, ${binary(byte >> 4, 4)}: that pattern means ${assembly(byte).replace(",", "")}.`
      : `The control unit finds no instruction with the pattern ${binary(byte >> 4, 4)}.`);

  if (!op || op === "HALT") {
    push("Execute", ["stop clock"], ["control", "control"], "control", null,
      "The control unit stops the clock. The program is over.", { halted: true });
  } else if (op === "LOADA" || op === "LOADB") {
    const register = op === "LOADA" ? "a" : "b";
    const name = register.toUpperCase();
    push("Execute", ["IR address out", "memory read"], ["ir", "memory"], "address", address,
      `The last four bits are an address. The core asks memory for address ${address}.`, {}, address);
    push("Execute", ["memory read", `${name} load`], ["memory", register], "data", start.memory[address],
      `${start.memory[address]} arrives from memory and register ${name} keeps it.`,
      { [register]: state.memory[address] }, address);
  } else if (op === "ADD" || op === "SUB" || op === "AND" || op === "OR") {
    const result = alu(op as AluOp, state.a, state.b);
    const sign = { ADD: "+", SUB: "−", AND: "AND", OR: "OR" }[op];
    push("Execute", [`ALU ${op}`], ["a", "alu"], "data", state.a,
      `Registers A and B feed the ALU, and the control unit tells it to ${op}.`);
    push("Execute", [`ALU ${op}`, "A load"], ["alu", "a"], "data", result.value,
      `${state.a} ${sign} ${state.b} = ${result.value}. Register A keeps the result.`,
      { a: result.value, zero: result.zero });
  } else if (op === "STORE") {
    const memory = state.memory.with(address, state.a);
    push("Execute", ["IR address out", "A out", "memory write"], ["a", "memory"], "data", state.a,
      `${state.a} leaves register A and memory writes it at address ${address}.`, { memory }, address);
  } else if (op === "JUMP" || state.zero) {
    push("Execute", ["IR address out", "PC load"], ["ir", "pc"], "address", address,
      `The program counter is overwritten with ${address}. That is all a jump is.`, { pc: address });
  } else {
    push("Execute", [], ["control", "control"], "control", null,
      "The last result was not zero, so nothing is switched on and the program counter stays.");
  }
  return steps;
}

/** Runs until HALT, or gives up after `limit` instructions. */
export function run(start: State, limit = 100): Micro[] {
  const steps: Micro[] = [];
  let state = start;
  for (let n = 0; n < limit && !state.halted; n++) {
    const next = instruction(state);
    steps.push(...next);
    state = next.at(-1)!.after;
  }
  return steps;
}

const fill = (code: number[], data: Record<number, number>) =>
  Array.from({ length: 16 }, (_, i) => data[i] ?? code[i] ?? 0);

export const programs = {
  "5 + 3": fill(
    [encode("LOADA", 14), encode("LOADB", 15), encode("ADD"), encode("STORE", 13), encode("HALT")],
    { 14: 5, 15: 3 },
  ),
  // Subtracts 1 until nothing is left, so it must jump back.
  "Count down from 3": fill(
    [
      encode("LOADA", 14),
      encode("LOADB", 15),
      encode("SUB"),
      encode("STORE", 13),
      encode("JZERO", 6),
      encode("JUMP", 2),
      encode("HALT"),
    ],
    { 14: 3, 15: 1 },
  ),
};
export type ProgramName = keyof typeof programs;

/** Turns a sum such as "5 + 3" into the program that computes it. */
export function compile(source: string) {
  const match = source.match(/^\s*(\d{1,3})\s*([+−-])\s*(\d{1,3})\s*$/);
  if (!match) return null;
  const [, x, sign, y] = match;
  if (+x > 255 || +y > 255) return null;
  return fill(
    [encode("LOADA", 14), encode("LOADB", 15), encode(sign === "+" ? "ADD" : "SUB"), encode("STORE", 13), encode("HALT")],
    { 14: +x, 15: +y },
  );
}

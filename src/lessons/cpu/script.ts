/**
 * The film of the lesson, as data. Every beat says what to show (taken from the
 * simulators, never drawn by hand) and what to say about it.
 */
import { alu, binary, fullAdder, settle, type Wires } from "./sim/logic.ts";
import { boot, programs, run, type Micro } from "./sim/machine.ts";
import type { Part, View } from "./scene";

export type Lab = "machine" | "adder" | "gates" | "speed";
export type Start = { lab: Lab; step?: number; a?: number; b?: number; column?: number; gates?: [0 | 1, 0 | 1] };

export type Question = { ask: string; options: string[]; answer: number; why: string };

export type Beat = {
  chapter: number;
  title: string;
  text: string;
  /** Absent for the opening, which is done by hand instead. */
  view?: View;
  /** Where Explore picks up from here. */
  start: Start;
  question?: Question;
  inset?: "byte" | "chain" | "cache" | "pipeline" | "cores" | "clock";
};

export const chapters = [
  { name: "Be the machine", ask: "What does a processor actually do all day?" },
  { name: "The language of a computer", ask: "How can a list of instructions sit inside a machine?" },
  { name: "Inside the core", ask: "Which parts does a machine need to read that list?" },
  { name: "One instruction's life", ask: "How do the parts cooperate?" },
  { name: "From bits to logic", ask: "How does the ALU add?" },
  { name: "From logic to switches", ask: "What is a gate made of?" },
  { name: "The rhythm", ask: "How fast can all this go?" },
  { name: "The modern processor", ask: "How are real chips so fast?" },
  { name: "All together", ask: "Can you trace it from end to end?" },
];

const program = programs["5 + 3"];
export const steps: Micro[] = run(boot(program));
const start = boot(program);
const done = steps.at(-1)!.after;
const ALL: Part[] = ["memory", "pc", "ir", "control", "a", "b", "alu"];
const columns = (a: number, b: number): Wires[] => alu("ADD", a, b).columns;
const add = (a: number, b: number, n: number, read?: number) => ({ columns: columns(a, b), done: n, read });

const core = (known: Part[], state = start): View => ({ level: "core", state, known });
const memoryOnly: View = { ...core(["memory"]), focus: "memory" };
const alus = (n: number, read?: number): View => ({ level: "alu", state: done, add: add(5, 3, n, read) });
const gates = (column: number): View => ({ level: "adder", state: done, add: add(5, 3, column + 1), column });
const mos = (a: 0 | 1, b: 0 | 1): View => ({
  level: "transistor",
  state: done,
  add: add(5, 3, 1),
  column: 0,
  gates: { a, b },
});

const micro = (index: number, title: string, question?: Question): Beat => ({
  chapter: 3,
  title,
  text: steps[index].text,
  view: { level: "core", state: steps[index].after, micro: steps[index], known: ALL },
  start: { lab: "machine", step: index },
  question,
});

const settling = settle(5, 3);
/** The wrong answer an impatient clock would read. */
const early = settling.history.findIndex((v, t) => t > 0 && v !== 0 && v !== 8);

const beats0: Beat[] = [
  {
    chapter: 0,
    title: "You are the machine",
    text: "Someone wants to know what 5 + 3 is. Before any silicon, do the job yourself. Follow each line exactly, using only the boxes and your two hands.",
    start: { lab: "machine" },
  },
  {
    chapter: 0,
    title: "That was a processor's whole job",
    text: "You did not need to know it was a sum. You copied, added, copied back and stopped. A CPU, or central processing unit, does exactly this: it follows simple instructions, one after another, billions of times a second. The boxes are its memory.",
    view: { level: "board", state: start },
    start: { lab: "machine" },
  },
  {
    chapter: 0,
    title: "Two things, and a path between",
    text: "Memory holds the list and the numbers, but cannot do anything with them. The processor can, but holds almost nothing. So the whole of computing is traffic: fetch something from memory, work on it, put the answer back.",
    view: core(["memory"]),
    start: { lab: "machine" },
  },
];

const beats1: Beat[] = [
  {
    chapter: 1,
    title: "Memory: numbered boxes",
    text: "This memory has 16 boxes. Each has an address, the small number, and holds one value. Your numbers 5 and 3 are at addresses 14 and 15. The list of instructions is in boxes 0 to 4.",
    view: memoryOnly,
    start: { lab: "machine" },
  },
  {
    chapter: 1,
    title: "An instruction is a number too",
    text: "Wires can only be high or low voltage, written 1 or 0. Eight of them together make a byte. The engineers who design a processor choose a code: here, the first four bits say what to do and the last four say where.",
    view: memoryOnly,
    start: { lab: "machine" },
    inset: "byte",
    question: {
      ask: "Box 1 holds 0010 1111. The code for LOAD B is 0010. What does the line say?",
      options: ["Load the number 15 into B", "Load whatever is in box 15 into B", "Load B into box 2"],
      answer: 1,
      why: "The last four bits, 1111, are 15: an address. The machine goes and looks there, and finds 3.",
    },
  },
  {
    chapter: 1,
    title: "Nothing marks it as code",
    text: "A box holding 0001 1110 is the instruction LOAD A, and also the number 30. The difference is only in how it is used: what the processor reads as its next line is an instruction, everything it fetches for that line is data.",
    view: memoryOnly,
    start: { lab: "machine" },
  },
];

const beats2: Beat[] = [
  {
    chapter: 2,
    title: "Where am I in the list?",
    text: "When you followed the list, your eyes kept your place. The processor keeps it in a tiny store called the program counter. It holds one number: the address of the next instruction. It starts at 0.",
    view: core(["memory", "pc"]),
    start: { lab: "machine" },
  },
  {
    chapter: 2,
    title: "What does this line say?",
    text: "Memory is slow and far, so the line is copied once into the instruction register and read from there. A register is a very small, very fast store inside the processor.",
    view: core(["memory", "pc", "ir"]),
    start: { lab: "machine" },
  },
  {
    chapter: 2,
    title: "Who flips the switches?",
    text: "Something must turn the line into action: open a path from memory, tell a register to keep what arrives. That is the control unit. It computes nothing. It reads the instruction and switches on the right wires.",
    view: core(["memory", "pc", "ir", "control"]),
    start: { lab: "machine" },
  },
  {
    chapter: 2,
    title: "Two hands and an adder",
    text: "Registers A and B are your two hands: they hold the numbers being worked on. The arithmetic and logic unit, the ALU, takes what they hold and produces a result. Together with the control unit and registers, it makes up a core.",
    view: core(ALL),
    start: { lab: "machine" },
  },
];

const titles: Record<number, string> = {
  0: "Fetch: ask for the line",
  1: "Fetch: the line arrives",
  2: "Fetch: move the bookmark",
  3: "Decode: read the line",
  4: "Execute: ask for the number",
  5: "Execute: keep it",
};
const first = steps.slice(0, 6).map((_, i) => micro(i, titles[i]));
const adding = steps.findIndex((s) => s.signals.includes("A load") && s.signals.includes("ALU ADD"));
const storing = steps.findIndex((s) => s.signals.includes("memory write"));
const beats3: Beat[] = [
  ...first,
  micro(steps.findIndex((s, i) => i > 5 && s.from === "memory" && s.to === "b"), "The same three moves for LOAD B", {
    ask: "After this, the program counter holds 2. What is in box 2?",
    options: ["The number 2", "The instruction ADD", "Nothing yet"],
    answer: 1,
    why: "Box 2 is the third line of the list: ADD. The program counter is an address, not a value to add.",
  }),
  micro(adding - 1, "Execute: ADD", {
    ask: "A holds 5 and B holds 3. Where will the 8 be after the next step?",
    options: ["In box 13 of memory", "In register A", "In the control unit"],
    answer: 1,
    why: "ADD only works between registers. Putting it in memory takes another instruction.",
  }),
  micro(adding, "Execute: keep the sum"),
  micro(storing, "STORE: the answer goes home"),
  micro(steps.length - 1, "HALT"),
];

const beats4: Beat[] = [
  {
    chapter: 4,
    title: "Open the ALU",
    text: `Five is ${binary(5)} and three is ${binary(3)}. Each place is worth twice the one to its right: 1, 2, 4, 8, and so on. So 101 is 4 + 1, and 11 is 2 + 1. The ALU has one slice for each of the eight places.`,
    view: alus(0),
    start: { lab: "adder", a: 5, b: 3 },
  },
  {
    chapter: 4,
    title: "The first column",
    text: "Add as you would on paper, right to left. In the ones place, 1 + 1 is two, which is written 10: put down 0 and carry 1 to the next column.",
    view: alus(1),
    start: { lab: "adder", a: 5, b: 3 },
  },
  {
    chapter: 4,
    title: "The carry travels",
    text: "The second column cannot finish until the first hands it the carry, and the third waits on the second. Here the carry passes along three columns.",
    view: alus(3),
    start: { lab: "adder", a: 5, b: 3 },
    question: {
      ask: "Columns 0 to 2 have each carried 1. What will the fourth column write?",
      options: ["0", "1", "It depends on the clock"],
      answer: 1,
      why: "Both its inputs are 0, but the carry coming in is 1. That 1 is the 8.",
    },
  },
  {
    chapter: 4,
    title: "Eight",
    text: "Reading the bottom row from the left gives 0000 1000. That is 8. No part of the machine knows arithmetic as a whole: each slice only answers about two bits and a carry.",
    view: alus(8),
    start: { lab: "adder", a: 5, b: 3 },
  },
  {
    chapter: 4,
    title: "One slice is nine gates",
    text: "A logic gate has inputs and one output, decided by a fixed rule. This one, NAND, gives 0 only when both inputs are 1. Nine of them, wired like this, add two bits and a carry. Amber wires carry a 1.",
    view: gates(0),
    start: { lab: "adder", a: 5, b: 3, column: 0 },
  },
  {
    chapter: 4,
    title: "Same gates, different inputs",
    text: "This is the second slice. Its wiring is identical, but a carry arrives, so different wires light up. The circuit does not decide anything: the output follows from the inputs.",
    view: gates(1),
    start: { lab: "adder", a: 5, b: 3, column: 1 },
  },
];

const beats5: Beat[] = [
  {
    chapter: 5,
    title: "Inside one gate: four switches",
    text: "A transistor is a switch with no moving part. A gate plate sits just above a gap in the silicon, separated by a very thin insulator. Its voltage lets current cross the gap, or not. A NAND uses four. Here A and B are 1: the two lower switches close, and the output is joined to ground. It reads 0.",
    view: mos(1, 1),
    start: { lab: "gates", gates: [1, 1] },
  },
  {
    chapter: 5,
    title: "Change one input",
    text: "Now B is 0. One lower switch opens, so the way to ground is broken. One upper switch, which closes on 0, joins the output to power. It reads 1.",
    view: mos(1, 0),
    start: { lab: "gates", gates: [1, 0] },
    question: {
      ask: "If both A and B are 0, what is the output?",
      options: ["0", "1", "Nothing is connected"],
      answer: 1,
      why: "Both upper switches close and both lower ones open. By design one side or the other is always connected, never both.",
    },
  },
  {
    chapter: 5,
    title: "This is the bottom",
    text: "Switches make gates, gates make slices, slices make the ALU, and the ALU with registers and a control unit makes a core. A modern chip holds billions of these switches. Nothing above this level adds anything physical: it is all arrangement.",
    view: mos(0, 0),
    start: { lab: "gates", gates: [0, 0] },
  },
];

const beats6: Beat[] = [
  {
    chapter: 6,
    title: "Switches take time",
    text: "Each gate needs a moment to react. When 5 and 3 reach the ALU, its outputs change, change again, and only then hold still.",
    view: alus(8, 0),
    start: { lab: "adder", a: 5, b: 3 },
    inset: "clock",
  },
  {
    chapter: 6,
    title: "Read too early",
    text: `After ${early} gate delays the outputs read ${settling.history[early]}. The circuit is not broken. The carry has simply not arrived.`,
    view: alus(8, settling.history[early]),
    start: { lab: "adder", a: 5, b: 3 },
    inset: "clock",
  },
  {
    chapter: 6,
    title: "So there is a clock",
    text: "A clock is a signal that ticks at a steady rate. Registers only take in a new value on a tick. The tick must be long enough for the slowest path to settle, which is why a clock cannot simply be turned up.",
    view: alus(8),
    start: { lab: "adder", a: 5, b: 3 },
    inset: "clock",
    question: {
      ask: "This adder is ready after 8 gate delays for 5 + 3, and after 17 for 255 + 1. How long must the tick be?",
      options: ["8 delays, the usual case", "17 delays, the worst case", "It can change with each sum"],
      answer: 1,
      why: "A clock ticks before anyone knows which numbers arrive, so it is set for the worst case. Designers shorten that path with cleverer adders.",
    },
  },
];

const modern: View = { level: "modern", state: done };
const beats7: Beat[] = [
  {
    chapter: 7,
    title: "Waiting for memory",
    text: "Fetching from main memory can take hundreds of clock ticks. So processors keep copies of what they used, and what sat next to it, in a small fast store close by: a cache.",
    view: { ...modern, focus: "cache" },
    start: { lab: "speed" },
    inset: "cache",
  },
  {
    chapter: 7,
    title: "An assembly line",
    text: "Fetch, decode and execute use different hardware, so a second instruction can be fetched while the first is decoded. This is pipelining. Each instruction takes just as long, but more finish each second. A jump can spoil the work already started.",
    view: { ...modern, focus: "pipeline" },
    start: { lab: "speed" },
    inset: "pipeline",
  },
  {
    chapter: 7,
    title: "More than one core",
    text: "Faster clocks ran into a wall of power and heat, so chips grew more cores instead. Each follows its own list. A job speeds up only in the parts that can be done side by side.",
    view: { ...modern, focus: "cores" },
    start: { lab: "speed" },
    inset: "cores",
    question: {
      ask: "A fifth of a job must be done in order. With a thousand cores, how much faster can it get?",
      options: ["About 1000 times", "About 200 times", "Less than 5 times"],
      answer: 2,
      why: "The ordered fifth still takes a fifth of the original time. This limit is called Amdahl's law.",
    },
  },
];

const beats8: Beat[] = [
  {
    chapter: 8,
    title: "From a wish to a result",
    text: "Come back up. A person wanted 5 + 3. A program said it. A translator turned the program into numbers in memory. A core fetched them one at a time, the control unit switched paths, the ALU added with gates made of switches, and 8 was written to memory.",
    view: { level: "board", state: done },
    start: { lab: "machine" },
    inset: "chain",
  },
  {
    chapter: 8,
    title: "Now it is your machine",
    text: "The real test is something you have not seen. In Explore you can change the numbers, write new instructions and solve problems that the machine checks by running your program.",
    view: { level: "core", state: done, known: ALL },
    start: { lab: "machine" },
  },
];

export const beats = [...beats0, ...beats1, ...beats2, ...beats3, ...beats4, ...beats5, ...beats6, ...beats7, ...beats8];

export const fullAdderRows = ([0, 1] as const).flatMap((a) =>
  ([0, 1] as const).flatMap((b) => ([0, 1] as const).map((c) => fullAdder(a, b, c))),
);

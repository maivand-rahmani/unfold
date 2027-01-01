/**
 * Everything the machine computes goes through here: four transistors make a
 * NAND, NANDs make the adder, and the adder does the machine's arithmetic.
 */
export type Bit = 0 | 1;

export type Transistor = {
  id: "P1" | "P2" | "N1" | "N2";
  kind: "p" | "n";
  input: "a" | "b";
  on: boolean;
};

/** A CMOS NAND: two p-type in parallel to power, two n-type in series to ground. */
export function nandSwitches(a: Bit, b: Bit) {
  const transistors: Transistor[] = [
    { id: "P1", kind: "p", input: "a", on: a === 0 },
    { id: "P2", kind: "p", input: "b", on: b === 0 },
    { id: "N1", kind: "n", input: "a", on: a === 1 },
    { id: "N2", kind: "n", input: "b", on: b === 1 },
  ];
  const [p1, p2, n1, n2] = transistors.map((t) => t.on);
  const toPower = p1 || p2;
  const toGround = n1 && n2;
  return { transistors, toPower, toGround, out: (toPower ? 1 : 0) as Bit };
}

export const nand = (a: Bit, b: Bit) => nandSwitches(a, b).out;

/** One column of an addition, as nine NAND gates. Each names its two inputs. */
export const FULL_ADDER = [
  ["n1", "a", "b"],
  ["n2", "a", "n1"],
  ["n3", "b", "n1"],
  ["x", "n2", "n3"],
  ["n4", "x", "c"],
  ["n5", "x", "n4"],
  ["n6", "c", "n4"],
  ["sum", "n5", "n6"],
  ["carry", "n4", "n1"],
] as const;

export type Wires = Record<string, Bit>;

export function fullAdder(a: Bit, b: Bit, c: Bit): Wires {
  const wires: Wires = { a, b, c };
  for (const [out, x, y] of FULL_ADDER) wires[out] = nand(wires[x], wires[y]);
  return wires;
}

export const WIDTH = 8;
export const bit = (value: number, n: number) => ((value >> n) & 1) as Bit;
export const binary = (value: number, width = WIDTH) =>
  (value & ((1 << width) - 1)).toString(2).padStart(width, "0");

export type AluOp = "ADD" | "SUB" | "AND" | "OR";

/** The arithmetic and logic unit. Subtraction is adding the inverse, plus one. */
export function alu(op: AluOp, a: number, b: number) {
  const columns: Wires[] = [];
  let value = 0;
  let carry: Bit = op === "SUB" ? 1 : 0;
  for (let n = 0; n < WIDTH; n++) {
    const x = bit(a, n);
    let y = bit(b, n);
    if (op === "SUB") y = nand(y, y);
    if (op === "AND" || op === "OR") {
      const out: Bit =
        op === "AND"
          ? nand(nand(x, y), nand(x, y))
          : nand(nand(x, x), nand(y, y));
      value |= out << n;
      columns.push({ a: x, b: y, c: 0, sum: out, carry: 0 });
      continue;
    }
    const wires = fullAdder(x, y, carry);
    columns.push(wires);
    value |= wires.sum << n;
    carry = wires.carry;
  }
  return { value, columns, carry: op === "ADD" || op === "SUB" ? carry : 0, zero: value === 0 };
}

/**
 * The adder's outputs over time, when every gate takes one step to react. It
 * starts settled on 0 + 0, the inputs change, and the change works its way up.
 * `history[t]` is the 8-bit sum that could be read after t steps.
 */
export function settle(a: number, b: number) {
  let columns: Wires[] = Array.from({ length: WIDTH }, () => fullAdder(0, 0, 0));
  const read = (state: Wires[]) => state.reduce((v, w, n) => v | (w.sum << n), 0);
  const history = [read(columns)];
  let settledAt = 0;
  for (let t = 1; t <= 64; t++) {
    const next = columns.map((old, n) => {
      // Each gate sees what its inputs held one step ago.
      const before: Wires = { ...old, a: bit(a, n), b: bit(b, n), c: n ? columns[n - 1].carry : 0 };
      const now: Wires = { ...before };
      for (const [out, x, y] of FULL_ADDER) now[out] = nand(before[x], before[y]);
      return now;
    });
    const changed = JSON.stringify(next) !== JSON.stringify(columns);
    columns = next;
    history.push(read(columns));
    if (!changed) break;
    settledAt = t;
  }
  return { history, settledAt };
}

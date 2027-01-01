"use client";
/**
 * One machine, seen at six depths. Every level sits physically inside the one
 * above it, so going deeper is a camera move, never a change of picture.
 * Amber is data, violet is instructions, cyan is control.
 */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { Vector3 } from "three";
import { FULL_ADDER, nandSwitches, binary, type Bit, type Wires } from "./sim/logic";
import { assembly, type Micro, type Place, type State } from "./sim/machine";
import styles from "./lesson.module.css";

export const COLOR = { data: "#ffb547", instruction: "#b79cff", address: "#b79cff", control: "#5ee0d6" } as const;
const STONE = "#2a2d36";
const RAISED = "#3a3e4a";
const DIM = "#23252d";

export type Level = "board" | "core" | "alu" | "adder" | "transistor" | "modern";
export type Part = "control" | "pc" | "ir" | "a" | "b" | "alu" | "memory";

export type View = {
  level: Level;
  state: State;
  /** The micro-step being shown, and how far its value has travelled. */
  micro?: Micro | null;
  progress?: number;
  /** Parts that have been introduced. All of them when left out. */
  known?: Part[];
  /** What the adder has on its inputs, and how many columns have finished. */
  add?: { columns: Wires[]; done: number; read?: number };
  /** The column opened up at the adder and transistor levels. */
  column?: number;
  gates?: { a: Bit; b: Bit };
  /** Moves the camera to one part of the current level. */
  focus?: "memory" | "cache" | "pipeline" | "cores";
};

type Vec = [number, number, number];
export type Label = { id: string; text: string; sub?: string; at: Vec; tone?: "data" | "instruction" | "control" | "quiet" };

/*
 * Where everything is. On a tall screen memory lies in front of the die, on a
 * wide one it stands beside it, so the machine fills whichever shape it is given.
 */
const DIE = { x: 0, z: -9 };
const PARTS: Record<Exclude<Part, "memory">, { x: number; z: number; w: number; d: number }> = {
  control: { x: -4.6, z: -14.2, w: 7.6, d: 5 },
  pc: { x: 4.6, z: -15.4, w: 7.6, d: 2.5 },
  ir: { x: 4.6, z: -12.3, w: 7.6, d: 2.5 },
  a: { x: -4.6, z: -8.2, w: 7.6, d: 2.8 },
  b: { x: 4.6, z: -8.2, w: 7.6, d: 2.8 },
  alu: { x: 0, z: -3.4, w: 16.8, d: 4.4 },
};
/** Wide screens list memory downwards in two columns; tall ones in four rows. */
const cellAt = (n: number, wide: boolean) =>
  wide
    ? { x: 14.6 + Math.floor(n / 8) * 4.6, z: -17.6 + (n % 8) * 2.45 }
    : { x: -6.75 + (n % 4) * 4.5, z: 5.2 + Math.floor(n / 4) * 3.4 };
const cellSize = (wide: boolean): [number, number] => (wide ? [4.1, 2.1] : [4.1, 2.9]);
/* The channel the bus runs along, between the die's rows and out to memory. */
const BUS = { x: 11.1, z: -10.35 };
const columnX = (n: number) => 7 - n * 2;
const ALU_Z = PARTS.alu.z;

/* The nine NANDs of one column, laid out left to right in the order they act. */
const GATE_SPOT: Record<string, [number, number]> = {
  n1: [-0.55, -0.9], n2: [-0.55, -0.25], n3: [-0.55, 0.4], x: [0, -0.25], n4: [0, 0.75],
  n5: [0.55, -0.55], n6: [0.55, 0.3], sum: [0.55, -1.1], carry: [0, 1.35],
};
const gateAt = (column: number, id: string): Vec => {
  const [x, z] = GATE_SPOT[id];
  return [columnX(column) + x * 1.05, 0.9, ALU_Z + z * 1.25];
};
const inputAt: Record<string, [number, number]> = { a: [-0.5, -1.75], b: [0, -1.75], c: [0.75, 1.35] };

/** The NAND that is opened into transistors. */
const NAND_ID = "n1";
const MOS = { P1: [-0.09, -0.07], P2: [0.09, -0.07], N1: [0, 0.035], N2: [0, 0.125] } as const;

export const SHOTS: Record<Level | "memory" | "pipeline", { centre: (column: number) => Vec; w: number; d: number; tilt: number; turn: number }> = {
  board: { centre: () => [0, 0, -0.5], w: 20, d: 38, tilt: 0.95, turn: 0.28 },
  core: { centre: () => [0, 0, -0.5], w: 19, d: 36, tilt: 1.22, turn: 0 },
  alu: { centre: () => [0, 0.5, ALU_Z], w: 17.6, d: 8, tilt: 1.15, turn: 0 },
  adder: { centre: (n) => [columnX(n), 0.9, ALU_Z + 0.1], w: 2.2, d: 5, tilt: 1.28, turn: 0 },
  transistor: { centre: (n) => { const [x, y, z] = gateAt(n, NAND_ID); return [x, y + 0.08, z + 0.02]; }, w: 0.46, d: 0.5, tilt: 1.08, turn: 0.2 },
  memory: { centre: () => [0, 0, 9], w: 19, d: 22, tilt: 1.15, turn: 0 },
  pipeline: { centre: () => [-4.5, 1, -13.5], w: 8.6, d: 9, tilt: 1.15, turn: 0.12 },
  modern: { centre: () => [0, 0, -5], w: 21, d: 30, tilt: 1.05, turn: 0.2 },
};

const ACROSS: Vec = [6.6, 0, -9];
const WIDE_SHOTS: Partial<typeof SHOTS> = {
  board: { centre: () => ACROSS, w: 35, d: 22, tilt: 1, turn: 0.14 },
  core: { centre: () => ACROSS, w: 33.5, d: 21, tilt: 1.22, turn: 0 },
  memory: { centre: () => [14.6, 0, -9], w: 14, d: 21, tilt: 1.15, turn: 0 },
  modern: { centre: () => ACROSS, w: 35, d: 22, tilt: 1.1, turn: 0.1 },
};

function Block({ at, size, color = STONE, glow = 0, opacity = 1 }: { at: Vec; size: Vec; color?: string; glow?: number; opacity?: number }) {
  return (
    <mesh position={at}>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={glow}
        roughness={0.72}
        metalness={0.1}
        transparent={opacity < 1}
        opacity={opacity}
        depthWrite={opacity === 1}
      />
    </mesh>
  );
}

/** A flat run between two points, turning once. */
function Wire({ from, to, color, width, glow = 0.7, via = "z" }: { from: Vec; to: Vec; color: string; width: number; glow?: number; via?: "x" | "z" }) {
  const bend: Vec = via === "z" ? [from[0], from[1], to[2]] : [to[0], from[1], from[2]];
  return (
    <>
      {[[from, bend], [bend, to]].map(([a, b], i) => (
        <Block
          key={i}
          at={[(a[0] + b[0]) / 2, a[1], (a[2] + b[2]) / 2]}
          size={[Math.abs(b[0] - a[0]) + width, width * 0.5, Math.abs(b[2] - a[2]) + width]}
          color={color}
          glow={glow}
        />
      ))}
    </>
  );
}

const placeAt = (place: Place, address: number | null, wide: boolean): Vec => {
  if (place === "memory") {
    const { x, z } = cellAt(address ?? 0, wide);
    return [x, 1.1, z];
  }
  const { x, z } = PARTS[place];
  return [x, 1.4, z];
};

/** The way a value goes: through the gap in the middle, which is the bus. */
function route(micro: Micro, wide: boolean): Vec[] {
  const from = placeAt(micro.from, micro.address, wide);
  const to = placeAt(micro.to, micro.address, wide);
  if (micro.from === micro.to) return [from, to];
  if (micro.from !== "memory" && micro.to !== "memory")
    return [from, [0, 1.4, from[2]], [0, 1.4, to[2]], to];
  // From the core out to memory; reversed when the value is coming in.
  const [core, cell] = micro.to === "memory" ? [from, to] : [to, from];
  const out: Vec[] = wide
    ? [core, [0, 1.4, core[2]], [0, 1.4, BUS.z], [BUS.x, 1.4, BUS.z], [BUS.x, 1.4, cell[2]], cell]
    : [core, [0, 1.4, core[2]], [0, 1.4, 2], [cell[0], 1.4, 2], cell];
  return micro.to === "memory" ? out : out.reverse();
}

function along(points: Vec[], progress: number): Vec {
  const lengths = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[2] - points[i][2]));
  let left = progress * lengths.reduce((a, b) => a + b, 0);
  for (let i = 0; i < lengths.length; i++) {
    if (left <= lengths[i] && lengths[i] > 0) {
      const t = left / lengths[i];
      return points[i].map((v, axis) => v + (points[i + 1][axis] - v) * t) as Vec;
    }
    left -= lengths[i];
  }
  return points.at(-1)!;
}

/* ---------- What is on screen, as 3D objects and as page text ---------- */

const known = (view: View, part: Part) => !view.known || view.known.includes(part);
const moving = (view: View) => view.micro && view.micro.from !== view.micro.to && (view.progress ?? 1) < 1;
/** A value is not there until it has arrived. */
const shown = (view: View) => (view.micro && (view.progress ?? 1) < 1 ? view.micro.before : view.state);

export function labels(view: View, wide = false): Label[] {
  const { level } = view;
  const column = view.column ?? 0;
  const state = shown(view);
  const out: Label[] = [];
  if (level === "board") {
    out.push({ id: "cpu", text: "CPU", sub: "does the work", at: [DIE.x, 2, DIE.z], tone: "control" });
    out.push({ id: "ram", text: "Memory", sub: "holds numbers", at: wide ? [16.9, 1.5, -9] : [0, 1.5, 11], tone: "data" });
  }
  if (level === "core") {
    const values: Record<Exclude<Part, "memory">, [string, string?, Label["tone"]?]> = {
      control: ["Control unit", view.micro?.signals.join(" · ") || "idle", "control"],
      pc: ["Program counter", String(state.pc), "instruction"],
      ir: ["Instruction register", state.ir === null ? "—" : assembly(state.ir).replace(",", ""), "instruction"],
      a: ["Register A", String(state.a), "data"],
      b: ["Register B", String(state.b), "data"],
      alu: ["ALU", "does arithmetic", "data"],
    };
    for (const part of Object.keys(PARTS) as (keyof typeof values)[]) {
      const [text, sub, tone] = values[part];
      if (known(view, part)) out.push({ id: part, text, sub, tone, at: [PARTS[part].x, 1, PARTS[part].z] });
    }
    state.memory.forEach((value, n) => {
      const { x, z } = cellAt(n, wide);
      // The program is whatever comes before the first empty byte, plus that HALT.
      const code = n <= state.memory.indexOf(0);
      out.push({
        id: `m${n}`,
        text: code && value >= 16 ? assembly(value).replace(/[,[\]]/g, "").replace("STORE A", "STORE") : String(value),
        sub: `box ${n}`,
        tone: code ? "instruction" : value ? "data" : "quiet",
        at: [x, 0.9, z],
      });
    });
    if (moving(view) && view.micro!.value !== null) {
      const { kind, value } = view.micro!;
      out.push({
        id: "token",
        text: kind === "instruction" ? binary(value!) : String(value),
        tone: kind === "address" ? "instruction" : kind,
        at: along(route(view.micro!, wide), view.progress ?? 1),
      });
    }
  }
  if (level === "alu" && view.add) {
    view.add.columns.forEach((w, n) => {
      const x = columnX(n);
      const done = n < view.add!.done;
      out.push({ id: `in${n}`, text: `${w.a}`, at: [x, 1.2, ALU_Z - 3.1], tone: "data" });
      out.push({ id: `in2${n}`, text: `${w.b}`, at: [x, 1.2, ALU_Z - 2.1], tone: "data" });
      const sum = view.add!.read === undefined ? w.sum : (view.add!.read >> n) & 1;
      out.push({ id: `sum${n}`, text: done ? `${sum}` : "?", at: [x, 1.2, ALU_Z + 2.6], tone: done && sum ? "data" : "quiet" });
      if (done && w.carry && n < 7 && view.add!.read === undefined) out.push({ id: `carry${n}`, text: "1", at: [x - 1, 1.5, ALU_Z], tone: "control" });
    });
  }
  if (level === "adder" && view.add) {
    const w = view.add.columns[column];
    for (const id of ["a", "b", "c"]) {
      const [x, z] = inputAt[id];
      out.push({ id, text: `${id === "c" ? "carry in" : id.toUpperCase()} ${w[id]}`, at: [columnX(column) + x * 1.05, 1.1, ALU_Z + z * 1.25], tone: id === "c" ? "control" : "data" });
    }
    out.push({ id: "s", text: `sum ${w.sum}`, at: gateAt(column, "sum"), tone: "data" });
    out.push({ id: "co", text: `carry out ${w.carry}`, at: gateAt(column, "carry"), tone: "control" });
    out.push({ id: "one", text: "NAND", at: gateAt(column, NAND_ID), tone: "quiet" });
  }
  if (level === "transistor" && view.gates) {
    const { a, b } = view.gates;
    const out1 = nandSwitches(a, b).out;
    const [x, y, z] = gateAt(column, NAND_ID);
    out.push({ id: "vdd", text: "power = 1", at: [x, y + 0.08, z - 0.17], tone: "data" });
    out.push({ id: "gnd", text: "ground = 0", at: [x, y + 0.08, z + 0.23], tone: "quiet" });
    for (const t of nandSwitches(a, b).transistors) {
      const [dx, dz] = MOS[t.id];
      const beside = t.kind === "n";
      out.push({
        id: t.id,
        text: `${t.input.toUpperCase()} = ${t.input === "a" ? a : b}`,
        sub: t.on ? "closed" : "open",
        at: [x + dx + (beside ? -0.115 : 0), y + 0.04, z + dz + (beside ? 0 : -0.052)],
        tone: t.on ? "data" : "quiet",
      });
    }
    out.push({ id: "y", text: `output ${out1}`, at: [x + 0.16, y + 0.1, z - 0.015], tone: out1 ? "data" : "quiet" });
  }
  if (level === "modern" && view.focus === "pipeline") {
    ["Fetch", "Decode", "Execute"].forEach((text, i) =>
      out.push({ id: text, text, sub: `instruction ${3 - i}`, at: [-4.5, 2, -15.4 + i * 1.9], tone: i === 0 ? "instruction" : i === 1 ? "control" : "data" }),
    );
  } else if (level === "modern") {
    [-4.5, 4.5].forEach((x, i) =>
      [-13.5, -4.5].forEach((z, j) => out.push({ id: `core${i}${j}`, text: `Core ${i * 2 + j + 1}`, sub: "own cache", at: [x, 2, z], tone: "control" })),
    );
    out.push({ id: "shared", text: "Shared cache", at: [0, 2, -9], tone: "data" });
    out.push({ id: "far", text: "Memory", sub: "far away", at: wide ? [16.9, 1.5, -9] : [0, 1.5, 9], tone: "quiet" });
  }
  return out;
}

function Board({ view, wide }: { view: View; wide: boolean }) {
  const { level, micro } = view;
  const state = shown(view);
  const inside = level !== "board";
  const deep = level === "adder" || level === "transistor";
  const lit = (part: Place) => micro && (micro.from === part || micro.to === part);
  const path = micro && micro.from !== micro.to ? route(micro, wide) : null;
  const token = path && moving(view) ? along(path, view.progress ?? 1) : null;
  const tone = micro ? COLOR[micro.kind] : COLOR.data;
  return (
    <>
      <Block at={wide ? [6.6, -0.9, -9] : [0, -0.9, 0]} size={wide ? [37, 0.6, 24] : [24, 0.6, 42]} color="#15171d" />
      {/* The processor's package and the silicon in it. */}
      <Block at={[DIE.x, -0.3, DIE.z]} size={[19.6, 0.6, 19.6]} color="#1d2029" />
      <Block at={[DIE.x, 0.1, DIE.z]} size={[18, 0.2, 18]} color="#242833" />
      {!inside && (
        <>
          <Block at={[DIE.x, 0.9, DIE.z]} size={[18.4, 1.4, 18.4]} color="#8d929e" />
          {Array.from({ length: 12 }, (_, i) => (
            // The pins face the memory.
            <Block
              key={i}
              at={wide ? [10.3, -0.35, DIE.z - 8.8 + i * 1.6] : [-8.8 + i * 1.6, -0.35, DIE.z + 10.3]}
              size={wide ? [1.2, 0.25, 0.5] : [0.5, 0.25, 1.2]}
              color="#c8a45a"
            />
          ))}
        </>
      )}
      {inside && level !== "modern" && (
        <>
          {(Object.keys(PARTS) as (keyof typeof PARTS)[]).map((part) => {
            const { x, z, w, d } = PARTS[part];
            if (part === "alu" && (level === "alu" || deep)) return null;
            return known(view, part) ? (
              <Block
                key={part}
                at={[x, 0.5, z]}
                size={[w, 0.6, d]}
                color={lit(part) ? (part === "control" ? "#235b60" : "#5a4a30") : RAISED}
                glow={lit(part) ? 0.25 : 0}
              />
            ) : (
              <Block key={part} at={[x, 0.26, z]} size={[w, 0.08, d]} color={DIM} />
            );
          })}
          {/* The control unit's lines run to whatever it is switching on. */}
          {micro && known(view, "control") &&
            [...new Set([micro.from, micro.to])].map((part) =>
              part === "control" ? null : (
                <Wire
                  key={part}
                  from={[PARTS.control.x, 0.86, PARTS.control.z]}
                  to={part === "memory" ? (wide ? [9.4, 0.86, BUS.z] : [-8.6, 0.86, 3]) : [PARTS[part].x - PARTS[part].w / 2 + 0.4, 0.86, PARTS[part].z]}
                  color={COLOR.control}
                  width={0.16}
                />
              ),
            )}
        </>
      )}
      {/* Memory is outside the processor, joined by the bus. */}
      {known(view, "memory") && (
        <>
          <Block at={wide ? [16.9, -0.25, -9] : [0, -0.25, 10.3]} size={wide ? [10.2, 0.5, 19.9] : [19.6, 0.5, 14.6]} color="#1b2a24" />
          <Block at={wide ? [10.8, -0.1, BUS.z] : [0, -0.1, 1.6]} size={wide ? [2.2, 0.2, 1.4] : [1.4, 0.2, 3.6]} color="#5a5f6b" />
          {state.memory.map((_, n) => {
            const { x, z } = cellAt(n, wide);
            const [w, d] = cellSize(wide);
            const busy = micro?.address === n;
            return (
              <Block key={n} at={[x, 0.3, z]} size={[w, 0.6, d]} color={busy ? "#5a4a30" : RAISED} glow={busy ? 0.3 : 0} />
            );
          })}
        </>
      )}
      {level === "core" && path && moving(view) &&
        path.slice(1).map((end, i) => <Wire key={i} from={path[i]} to={end} color={tone} width={0.18} />)}
      {level === "core" && token && <Block at={[token[0], token[1] + 0.25, token[2]]} size={[3.4, 0.4, wide ? 1.2 : 1.5]} color={tone} glow={0.8} />}
    </>
  );
}

/** Eight columns, each one a full adder, with the carry handed to the left. */
function Adder({ view }: { view: View }) {
  const { add, level } = view;
  if (!add) return null;
  const opened = level === "adder" || level === "transistor" ? (view.column ?? 0) : -1;
  return (
    <>
      <Block at={[0, 0.35, ALU_Z]} size={[16.8, 0.3, 4.4]} color="#2c2a28" />
      {add.columns.map((w, n) => {
        if (opened >= 0) return null;
        const x = columnX(n);
        const done = n < add.done;
        const sum = add.read === undefined ? w.sum : (add.read >> n) & 1;
        return (
          <group key={n}>
            <Block at={[x, 0.85, ALU_Z]} size={[1.5, 0.7, 3]} color={done ? "#4a4030" : RAISED} glow={done ? 0.15 : 0} />
            {[w.a, w.b].map((v, i) => (
              <Block key={i} at={[x, 0.75, ALU_Z - 3.1 + i]} size={[0.8, v ? 0.8 : 0.15, 0.7]} color={v ? COLOR.data : RAISED} glow={v ? 0.6 : 0} />
            ))}
            <Block at={[x, 0.75, ALU_Z + 2.6]} size={[1.2, done && sum ? 0.8 : 0.15, 0.9]} color={done && sum ? COLOR.data : RAISED} glow={done && sum ? 0.6 : 0} />
            {n < 7 && <Block at={[x - 1, 0.9, ALU_Z]} size={[0.7, 0.2, 0.3]} color={done && w.carry && add.read === undefined ? COLOR.control : DIM} glow={done && w.carry && add.read === undefined ? 0.9 : 0} />}
          </group>
        );
      })}
    </>
  );
}

/** The opened column: nine identical gates and the wires between them. */
function Gates({ view }: { view: View }) {
  const column = view.column ?? 0;
  if (!view.add) return null;
  const w = view.add.columns[column];
  const pin = (id: string): Vec => {
    if (id in inputAt) return [columnX(column) + inputAt[id][0] * 1.05, 0.75, ALU_Z + inputAt[id][1] * 1.25];
    const [x, , z] = gateAt(column, id);
    return [x, 0.75, z];
  };
  const opened = view.level === "transistor";
  return (
    <>
      {/* Below the gate level only the neighbouring blocks stay, as context. */}
      {!opened && FULL_ADDER.flatMap(([out, ...inputs], g) =>
        inputs.map((input, i) => (
          <Wire
            key={`${out}${i}`}
            from={[pin(input)[0], 0.56 + ((g * 2 + i) % 7) * 0.012, pin(input)[2]]}
            to={[pin(out)[0] + (i ? 0.08 : -0.08), 0.75, pin(out)[2]]}
            color={w[input] ? COLOR.data : "#5d6170"}
            glow={w[input] ? 0.7 : 0}
            width={0.025}
            via={i ? "x" : "z"}
          />
        )),
      )}
      {!opened && ["a", "b", "c"].map((id) => (
        <Block key={id} at={pin(id)} size={[0.22, 0.3, 0.22]} color={w[id] ? COLOR.data : "#5d6170"} glow={w[id] ? 0.6 : 0} />
      ))}
      {FULL_ADDER.map(([id]) =>
        opened && id === NAND_ID ? null : (
          <Block key={id} at={gateAt(column, id)} size={[0.4, 0.22, 0.46]} color={w[id] ? "#6b5634" : "#484c59"} glow={w[id] ? 0.25 : 0} />
        ),
      )}
    </>
  );
}

/** One switch: two pools of silicon, and a gate held just above the gap. */
function Mosfet({ at, on, kind, high }: { at: Vec; on: boolean; kind: "p" | "n"; high: boolean }) {
  const pool = kind === "p" ? "#8a5b6e" : "#4f6f8f";
  return (
    <group position={at}>
      <Block at={[0, -0.018, 0]} size={[0.12, 0.018, 0.06]} color="#3b3f4b" />
      <Block at={[-0.04, -0.004, 0]} size={[0.032, 0.016, 0.052]} color={pool} />
      <Block at={[0.04, -0.004, 0]} size={[0.032, 0.016, 0.052]} color={pool} />
      {/* The channel exists only while the gate's voltage holds it open. */}
      {on && <Block at={[0, -0.004, 0]} size={[0.05, 0.01, 0.04]} color={COLOR.data} glow={1} />}
      <Block at={[0, 0.007, 0]} size={[0.046, 0.004, 0.06]} color="#cfe6ff" opacity={0.35} />
      <Block at={[0, 0.019, 0]} size={[0.04, 0.018, 0.064]} color={high ? COLOR.control : "#6a7080"} glow={high ? 0.5 : 0} opacity={0.4} />
    </group>
  );
}

function Transistors({ view }: { view: View }) {
  if (!view.gates) return null;
  const { a, b } = view.gates;
  const circuit = nandSwitches(a, b);
  const [x, y, z] = gateAt(view.column ?? 0, NAND_ID);
  const put = (dx: number, dz: number): Vec => [x + dx, y, z + dz];
  const output = circuit.out ? COLOR.data : "#5d6170";
  const run = (from: [number, number], to: [number, number], color: string, via: "x" | "z" = "z") => (
    <Wire from={put(...from)} to={put(...to)} color={color} width={0.008} glow={color === "#5d6170" ? 0 : 0.8} via={via} />
  );
  return (
    <>
      <Block at={[x, y - 0.036, z + 0.02]} size={[0.42, 0.01, 0.46]} color="#1a1c23" />
      <Block at={put(0, -0.16)} size={[0.3, 0.014, 0.016]} color={COLOR.data} glow={0.8} />
      <Block at={put(0, 0.185)} size={[0.3, 0.014, 0.016]} color="#5d6170" />
      {/* Power feeds both p switches; either one can lift the output. */}
      {run([-0.13, -0.16], [-0.13, -0.07], COLOR.data)}
      {run([0.05, -0.16], [0.05, -0.07], COLOR.data)}
      {run([-0.05, -0.07], [0, -0.015], output)}
      {run([0.13, -0.07], [0, -0.015], output)}
      {run([0, -0.015], [0.14, -0.015], output, "x")}
      {/* The two n switches stand in a line: both must close to reach ground. */}
      {run([0, -0.015], [-0.04, 0.035], output, "x")}
      {run([0.04, 0.035], [-0.04, 0.125], a && b ? COLOR.data : "#5d6170", "x")}
      {run([0.04, 0.125], [0, 0.185], "#5d6170", "x")}
      {circuit.transistors.map((t) => (
        <Mosfet key={t.id} at={put(...(MOS[t.id] as unknown as [number, number]))} on={t.on} kind={t.kind} high={(t.input === "a" ? a : b) === 1} />
      ))}
    </>
  );
}

function Modern({ focus }: { focus: View["focus"] }) {
  return (
    <>
      {[-4.5, 4.5].flatMap((x) =>
        [-13.5, -4.5].map((z) => (
          <group key={`${x}${z}`}>
            <Block at={[x, 0.8, z]} size={[7.4, 1.2, 6.4]} color={focus === "cores" ? "#235b60" : RAISED} glow={focus === "cores" ? 0.25 : 0} />
            {focus === "pipeline" && x < 0 && z < -9 ? (
              [COLOR.instruction, COLOR.control, COLOR.data].map((color, i) => (
                <Block key={color} at={[x, 1.55, z - 1.9 + i * 1.9]} size={[6.4, 0.3, 1.6]} color={color} glow={0.25} />
              ))
            ) : (
              <Block at={[x, 1.5, z + 2]} size={[6.4, 0.25, 1.6]} color={focus === "cache" ? COLOR.data : "#6b5634"} glow={focus === "cache" ? 0.6 : 0.2} />
            )}
          </group>
        )),
      )}
      <Block at={[0, 0.9, -9]} size={[17, 1.1, 2]} color={focus === "cache" ? COLOR.data : "#7a6038"} glow={focus === "cache" ? 0.5 : 0.25} />
    </>
  );
}

/* ---------- Camera and text ---------- */

/** Flies to the current level's shot and keeps the page text on its objects. */
function Camera({ view, wide, overlay, list }: { view: View; wide: boolean; overlay: RefObject<Map<string, HTMLElement>>; list: Label[] }) {
  const { camera, size, invalidate } = useThree();
  const now = useRef<number[] | null>(null);
  const key = view.focus === "memory" || view.focus === "pipeline" ? view.focus : view.level;
  const shot = (wide && WIDE_SHOTS[key]) || SHOTS[key];
  const centre = shot.centre(view.column ?? 0);
  useEffect(() => invalidate());

  useFrame((_, delta) => {
    // Fit the shot's box to this screen.
    const half = Math.tan(((camera as unknown as { fov: number }).fov * Math.PI) / 360);
    const aspect = size.width / size.height;
    const distance = Math.max(shot.w / 2 / (half * aspect), (shot.d / 2) * Math.sin(shot.tilt) / half) * 1.04 + (shot.d / 2) * Math.cos(shot.tilt) * 0.5;
    // Distance is eased as a logarithm, so a dive through scales has an even pace.
    const want = [...centre, Math.log(distance), shot.tilt, shot.turn];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const blend = !now.current || still ? 1 : 1 - Math.exp(-Math.min(delta, 0.12) * 3.2);
    const from = now.current ?? want;
    // Near its goal the centre closes faster than the zoom, so the target stays in frame.
    const next = want.map((v, i) => from[i] + (v - from[i]) * (i < 3 && want[3] < from[3] ? Math.min(1, blend * 1.8) : blend));
    now.current = next;
    const [x, y, z, logD, tilt, turn] = next;
    const d = Math.exp(logD);
    camera.position.set(x + Math.sin(turn) * Math.cos(tilt) * d, y + Math.sin(tilt) * d, z + Math.cos(turn) * Math.cos(tilt) * d);
    camera.lookAt(x, y, z);
    camera.near = d * 0.05;
    camera.far = d * 20;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();

    const arrived = want.every((v, i) => Math.abs(v - next[i]) < Math.max(0.002, Math.abs(v) * 0.001));
    for (const label of list) {
      const element = overlay.current.get(label.id);
      if (!element) continue;
      const p = new Vector3(...label.at).project(camera);
      element.style.transform = `translate(-50%, -50%) translate(${((p.x + 1) / 2) * size.width}px, ${((1 - p.y) / 2) * size.height}px)`;
      // Text would swim during a dive, so it returns when the camera settles.
      element.style.opacity = arrived || label.id === "token" ? "1" : "0";
    }
    if (!arrived) invalidate();
  });
  return null;
}

export default function Scene({ view, onSelectByte }: { view: View; onSelectByte?: (address: number) => void }) {
  const overlay = useRef(new Map<string, HTMLElement>());
  const world = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(false);
  useLayoutEffect(() => {
    const box = world.current!;
    const measure = () => setWide(box.clientWidth > box.clientHeight * 1.15);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);
  const list = labels(view, wide);
  const deep = view.level === "adder" || view.level === "transistor";
  return (
    <div className={styles.world} ref={world} data-wide={wide}>
      <Canvas flat dpr={[1, 2]} frameloop="demand" camera={{ fov: 30 }}>
        <color attach="background" args={["#0d0e12"]} />
        <hemisphereLight args={["#e8e4ff", "#0d0e12", 1.25]} />
        <directionalLight position={[-14, 22, 6]} intensity={1.9} />
        <Camera view={view} wide={wide} overlay={overlay} list={list} />
        <Board view={view} wide={wide} />
        {(view.level === "alu" || deep) && <Adder view={view} />}
        {deep && <Gates view={view} />}
        {view.level === "transistor" && <Transistors view={view} />}
        {view.level === "modern" && <Modern focus={view.focus} />}
        {view.level === "core" && onSelectByte &&
          view.state.memory.map((_, n) => {
            const { x, z } = cellAt(n, wide);
            const [w, d] = cellSize(wide);
            return (
              <mesh key={n} position={[x, 0.7, z]} onClick={(e) => e.delta < 6 && onSelectByte(n)} visible={false}>
                <boxGeometry args={[w, 0.6, d]} />
              </mesh>
            );
          })}
      </Canvas>
      <div className={styles.overlay} aria-hidden="true">
        {list.map((label) => (
          <span
            key={label.id}
            ref={(node) => {
              if (node) overlay.current.set(label.id, node);
              else overlay.current.delete(label.id);
            }}
            className={styles.label}
            data-tone={label.tone}
            data-kind={label.id === "token" ? "token" : /^m\d/.test(label.id) ? "byte" : undefined}
          >
            <b>{label.text}</b>
            {label.sub && <small>{label.sub}</small>}
          </span>
        ))}
      </div>
    </div>
  );
}

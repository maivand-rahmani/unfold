"use client";
import { Canvas, useThree, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { CanvasTexture, SRGBColorSpace, Vector3 } from "three";
import { bits, describe, type Machine, type Part, type Step } from "./model";
import styles from "./lesson.module.css";

/* The machine as an object on a table. Every byte is eight pins: up is 1 and
   down is 0, so a number can be seen to be the same thing as an instruction. */

const AMBER = "#ffc65c";
const ICE = "#7fe3ff";
const PALE = "#e6efff";
const MUTED = "#8ea3d0";

type Spot = { x: number; z: number; w: number; d: number };
type Register = Exclude<Part, `mem:${number}`>;
type Plan = {
  parts: Record<Register, Spot>;
  cell: (n: number) => Spot;
  /** The shared bus between processor and memory. */
  lane: { axis: "x" | "z"; at: number };
  slabs: [Spot, Spot];
  /** Where the camera starts. */
  view: { around: number; above: number };
};

const spot = (x: number, z: number, w: number, d: number): Spot => ({ x, z, w, d });
const CELL = { w: 2.4, d: 2.1, across: 2.75, down: 2.65 };
const cells = (left: number, top: number) => (n: number) =>
  spot(left + (n % 4) * CELL.across, top + Math.floor(n / 4) * CELL.down, CELL.w, CELL.d);

const plans: Record<"wide" | "tall", Plan> = {
  wide: {
    parts: {
      pc: spot(-9.9, -3.6, 3.6, 2.3),
      ir: spot(-5.4, -3.6, 4.6, 2.3),
      decoder: spot(-5.4, -0.9, 4.6, 1.5),
      acc: spot(-9.9, 2.4, 3.6, 2.6),
      alu: spot(-5.4, 2.4, 4.6, 2.6),
    },
    cell: cells(0, -4),
    view: { around: 0.12, above: 0.98 },
    lane: { axis: "x", at: -2.2 },
    slabs: [spot(-7.6, -0.5, 9.2, 9.6), spot(4.1, 0.35, 11.4, 12)],
  },
  tall: {
    parts: {
      pc: spot(-2.75, -10.3, 4.8, 2.3),
      ir: spot(2.75, -10.3, 4.8, 2.3),
      decoder: spot(2.75, -7.9, 4.8, 1.5),
      acc: spot(-2.75, -5, 4.8, 2.6),
      alu: spot(2.75, -5, 4.8, 2.6),
    },
    cell: cells(-4.125, -0.2),
    // Held upright, a phone has no width to spare for a turned view.
    view: { around: 0, above: 1.08 },
    lane: { axis: "z", at: -2.4 },
    slabs: [spot(0, -7.35, 11.4, 9.1), spot(0, 3.9, 11.4, 11.2)],
  },
};

const spotOf = (plan: Plan, part: Part) =>
  part.startsWith("mem:") ? plan.cell(Number(part.slice(4))) : plan.parts[part as Register];

type Point = [x: number, z: number];

/** Values leave a byte by the gutter beside it, so they never cross other bytes. */
function route(plan: Plan, from: Part, to: Part): Point[] {
  const { axis, at } = plan.lane;
  const stub = (part: Part): Point[] => {
    const { x, z, w, d } = spotOf(plan, part);
    if (!part.startsWith("mem:")) return [[x, z]];
    return [
      [x, z],
      axis === "x" ? [x, z + d / 2 + 0.25] : [x + w / 2 + 0.17, z],
    ];
  };
  const a = stub(from);
  const b = stub(to).reverse();
  if (!from.startsWith("mem:") && !to.startsWith("mem:")) return [...a, ...b];
  const onLane = ([x, z]: Point): Point => (axis === "x" ? [at, z] : [x, at]);
  return [...a, onLane(a.at(-1)!), onLane(b[0]), ...b];
}

const length = (a: Point, b: Point) => Math.hypot(b[0] - a[0], b[1] - a[1]);

function along(points: Point[], progress: number): Point {
  const lengths = points.slice(1).map((p, i) => length(points[i], p));
  let left = progress * lengths.reduce((a, b) => a + b, 0);
  for (let i = 0; i < lengths.length; i++) {
    if (left <= lengths[i] && lengths[i] > 0) {
      const t = left / lengths[i];
      return [
        points[i][0] + (points[i + 1][0] - points[i][0]) * t,
        points[i][1] + (points[i + 1][1] - points[i][1]) * t,
      ];
    }
    left -= lengths[i];
  }
  return points.at(-1)!;
}

type Line = { text: string; x: number; y: number; size: number; color?: string; align?: CanvasTextAlign };

/** Text painted flat onto a surface. Positions and sizes are in world units. */
function Label({ w, d, lines, position }: { w: number; d: number; lines: Line[]; position: [number, number, number] }) {
  const invalidate = useThree((state) => state.invalidate);
  const key = JSON.stringify(lines);
  const texture = useMemo(() => {
    const scale = 128;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(d * scale);
    const paint = canvas.getContext("2d")!;
    for (const line of JSON.parse(key) as Line[]) {
      paint.font = `600 ${line.size * scale}px ui-monospace, Menlo, Consolas, monospace`;
      paint.fillStyle = line.color ?? PALE;
      paint.textAlign = line.align ?? "center";
      paint.textBaseline = "middle";
      paint.fillText(line.text, line.x * scale, line.y * scale);
    }
    const made = new CanvasTexture(canvas);
    made.colorSpace = SRGBColorSpace;
    made.anisotropy = 8;
    return made;
  }, [key, w, d]);
  useEffect(() => {
    invalidate();
    return () => texture.dispose();
  }, [texture, invalidate]);
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[w, d]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} />
    </mesh>
  );
}

function Block({ at, size, color, glow }: { at: [number, number, number]; size: [number, number, number]; color: string; glow?: number }) {
  return (
    <mesh position={at}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={glow ?? 0.12} roughness={0.6} />
    </mesh>
  );
}

/** Pins for the low `count` bits of a number, most significant on the left. */
function Pins({ value, count = 8, width, at }: { value: number | null; count?: number; width: number; at: [number, number, number] }) {
  const step = width / (count + (count === 8 ? 0.6 : 0));
  return (
    <group position={at}>
      {Array.from({ length: count }, (_, i) => {
        const on = value !== null && ((value >> (count - 1 - i)) & 1) === 1;
        const top = count === 8 && i < 4;
        const half = count === 8 && i >= 4 ? step * 0.6 : 0;
        const height = on ? 0.55 : 0.09;
        return (
          <Block
            key={i}
            at={[-width / 2 + step * (i + 0.5) + half, height / 2, 0]}
            size={[step * 0.66, height, 0.3]}
            color={on ? (top ? AMBER : ICE) : "#33487c"}
            glow={on ? 0.55 : 0.1}
          />
        );
      })}
    </group>
  );
}

/** A frame around a surface, to mark it. */
function Frame({ w, d, y, color }: { w: number; d: number; y: number; color: string }) {
  const t = 0.09;
  return (
    <group position={[0, y, 0]}>
      <Block at={[0, 0, -d / 2]} size={[w + t, t, t]} color={color} glow={0.8} />
      <Block at={[0, 0, d / 2]} size={[w + t, t, t]} color={color} glow={0.8} />
      <Block at={[-w / 2, 0, 0]} size={[t, t, d]} color={color} glow={0.8} />
      <Block at={[w / 2, 0, 0]} size={[t, t, d]} color={color} glow={0.8} />
    </group>
  );
}

function RegisterBlock({
  spot: { x, z, w, d },
  name,
  value,
  note,
  active,
  pins,
}: {
  spot: Spot;
  name: string;
  value: string;
  note?: string;
  active: boolean;
  pins?: { value: number | null; count?: number };
}) {
  const lines: Line[] = [{ text: name, x: w / 2, y: 0.22, size: 0.27, color: MUTED }];
  const room = pins ? d * 0.55 : d;
  lines.push({ text: value, x: w / 2, y: room * (note ? 0.54 : 0.64), size: note ? 0.54 : 0.62 });
  if (note) lines.push({ text: note, x: w / 2, y: room - 0.13, size: 0.24, color: MUTED });
  return (
    <group position={[x, 0, z]}>
      <Block at={[0, 0.25, 0]} size={[w, 0.5, d]} color={active ? "#27447f" : "#172650"} />
      {active && <Frame w={w} d={d} y={0.52} color={ICE} />}
      {pins && <Pins value={pins.value} count={pins.count} width={Math.min(w - 0.5, 3.6)} at={[0, 0.5, -d / 2 + 0.35]} />}
      <Label w={w} d={room} lines={lines} position={[0, 0.515, d / 2 - room / 2]} />
    </group>
  );
}

type SceneProps = {
  machine: Machine;
  step: Step | null;
  /** How far the travelling value has got, from 0 to 1. */
  progress: number;
  selected?: number;
  onSelect?: (address: number) => void;
};

/** Holds the camera where everything fits, leaning towards a travelling value. */
function Rig({ plan, turn, lean }: { plan: Plan; turn: { around: number; above: number }; lean: Point | null }) {
  const { camera, size, invalidate } = useThree();
  useLayoutEffect(() => {
    const corners = plan.slabs.flatMap(({ x, z, w, d }) =>
      [-1, 1].flatMap((i) => [-1, 1].flatMap((j) => [0, 1.2].map((y) => new Vector3(x + (i * w) / 2, y, z + (j * d) / 2)))),
    );
    const xs = corners.map((c) => c.x);
    const zs = corners.map((c) => c.z);
    const centre = new Vector3((Math.min(...xs) + Math.max(...xs)) / 2, 0, (Math.min(...zs) + Math.max(...zs)) / 2);
    const around = plan.view.around + turn.around;
    const above = clamp(plan.view.above + turn.above, 0.55, 1.5);
    const from = new Vector3(
      Math.sin(around) * Math.cos(above),
      Math.sin(above),
      Math.cos(around) * Math.cos(above),
    );
    const place = (distance: number, target: Vector3) => {
      camera.position.copy(target).addScaledVector(from, distance);
      camera.lookAt(target);
      camera.updateMatrixWorld();
    };
    let near = 5;
    let far = 200;
    for (let i = 0; i < 24; i++) {
      const middle = (near + far) / 2;
      place(middle, centre);
      const fits = corners.every((corner) => {
        const seen = corner.clone().project(camera);
        return Math.abs(seen.x) < 0.94 && Math.abs(seen.y) < 0.92;
      });
      if (fits) far = middle;
      else near = middle;
    }
    const target = lean ? centre.clone().lerp(new Vector3(lean[0], 0, lean[1]), 0.07) : centre;
    place(far, target);
    invalidate();
  }, [camera, size, invalidate, plan, turn, lean]);
  return null;
}

function Machine3D({ machine, step, progress, selected, onSelect, turn }: SceneProps & { turn: { around: number; above: number } }) {
  const size = useThree((state) => state.size);
  const plan = plans[size.width < size.height ? "tall" : "wide"];
  const active = (part: Part) => step?.from === part || step?.to === part;
  const path = step && step.from !== step.to ? route(plan, step.from, step.to) : null;
  const travelling = path && progress < 1;
  const token = travelling ? along(path, progress) : null;
  const still = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pull = Math.sin(Math.PI * progress);
  const lean = useMemo<Point | null>(() => {
    if (!token || still) return null;
    const [a, b] = [path![0], path!.at(-1)!];
    const middle: Point = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    return [middle[0] + (token[0] - middle[0]) * pull, middle[1] + (token[1] - middle[1]) * pull];
  }, [token?.[0], token?.[1], still]);

  // The top four bits travel alone to the decoder, so they stay amber.
  const carried = step?.carries ?? "";
  const opcode = /^[01]{4}$/.test(carried);
  const number = opcode ? parseInt(carried, 2) : /^\d+$/.test(carried) ? Number(carried) : null;

  return (
    <>
      <Rig plan={plan} turn={turn} lean={lean} />
      <hemisphereLight args={["#dbe8ff", "#101a38", 1.5]} />
      <directionalLight position={[-6, 12, 8]} intensity={1.6} />

      {plan.slabs.map((slab, i) => (
        <group key={i} position={[slab.x, 0, slab.z]}>
          <Block at={[0, -0.2, 0]} size={[slab.w, 0.4, slab.d]} color={i ? "#0f1a36" : "#132044"} />
          <Label
            w={slab.w}
            d={0.7}
            position={[0, 0.012, slab.d / 2 - 0.4]}
            lines={[{ text: i ? "MEMORY · 16 BYTES" : "PROCESSOR", x: 0.35, y: 0.35, size: 0.36, color: MUTED, align: "left" }]}
          />
        </group>
      ))}

      <RegisterBlock spot={plan.parts.pc} name="PROGRAM COUNTER" value={String(machine.pc)} note="next address" active={active("pc")} pins={{ value: machine.pc, count: 4 }} />
      <RegisterBlock
        spot={plan.parts.ir}
        name="INSTRUCTION REGISTER"
        value={machine.ir === null ? "—" : `${bits(machine.ir).slice(0, 4)} ${bits(machine.ir).slice(4)}`}
        active={active("ir")}
        pins={{ value: machine.ir }}
      />
      <RegisterBlock spot={plan.parts.decoder} name="DECODER" value={machine.decoded || "—"} active={active("decoder")} />
      <RegisterBlock spot={plan.parts.acc} name="ACCUMULATOR" value={String(machine.acc)} active={active("acc")} pins={{ value: machine.acc }} />
      <RegisterBlock spot={plan.parts.alu} name="ARITHMETIC UNIT" value={machine.sum || "+ −"} active={active("alu")} />

      {machine.memory.map((value, n) => {
        const { x, z, w, d } = plan.cell(n);
        const on = active(`mem:${n}`);
        const lines: Line[] = [
          { text: String(n), x: 0.14, y: 0.22, size: 0.28, color: MUTED, align: "left" },
          { text: String(value), x: w / 2, y: 0.42, size: 0.58 },
        ];
        if (value >= 16) lines.push({ text: describe(value), x: w / 2, y: 0.95, size: 0.28, color: "#a9bbe0" });
        return (
          <group
            key={n}
            position={[x, 0, z]}
            onClick={onSelect && ((event: ThreeEvent<MouseEvent>) => {
              if (event.delta > 6) return;
              event.stopPropagation();
              onSelect(n);
            })}
            onPointerOver={onSelect && (() => (document.body.style.cursor = "pointer"))}
            onPointerOut={onSelect && (() => (document.body.style.cursor = ""))}
          >
            <Block at={[0, 0.18, 0]} size={[w, 0.36, d]} color={on ? "#2b4a8c" : "#172650"} />
            {n === machine.pc && !machine.halted && <Frame w={w} d={d} y={0.39} color={AMBER} />}
            {n === selected && <Frame w={w - 0.22} d={d - 0.22} y={0.39} color="#ffffff" />}
            <Pins value={value} width={w - 0.35} at={[0, 0.36, -d / 2 + 0.38]} />
            <Label w={w} d={1.2} lines={lines} position={[0, 0.372, d / 2 - 0.62]} />
          </group>
        );
      })}

      {travelling &&
        path.slice(1).map((end, i) => {
          const start = path[i];
          const span = length(start, end);
          return (
            <group key={i} position={[(start[0] + end[0]) / 2, 0.06, (start[1] + end[1]) / 2]} rotation={[0, Math.atan2(end[0] - start[0], end[1] - start[1]), 0]}>
              <Block at={[0, 0, 0]} size={[0.09, 0.05, span]} color={ICE} glow={0.7} />
            </group>
          );
        })}

      {token && (
        <group position={[token[0], 1.15 + pull * 1.3, token[1]]}>
          <Block at={[0, 0, 0]} size={[2.5, 0.14, 1.25]} color={opcode ? AMBER : ICE} glow={0.5} />
          {number !== null && <Pins value={number} count={opcode ? 4 : 8} width={opcode ? 1.2 : 2.25} at={[0, 0.07, -0.3]} />}
          <Label w={2.5} d={0.7} position={[0, 0.085, 0.25]} lines={[{ text: carried, x: 1.25, y: 0.35, size: 0.55, color: "#06101f" }]} />
        </group>
      )}
    </>
  );
}

/** How far the visitor has turned the machine from where it started. */
const HOME = { around: 0, above: 0 };
const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

export default function Scene(props: SceneProps) {
  const [turn, setTurn] = useState(HOME);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const spin = (around: number, above: number) =>
    setTurn((t) => ({ around: clamp(t.around + around, -0.7, 0.7), above: clamp(t.above + above, -0.45, 0.5) }));
  return (
    <div className={styles.stage}>
      <div
        className={styles.scene}
        role="group"
        tabIndex={0}
        aria-label={`Processor and memory in three dimensions. Program counter ${props.machine.pc}, accumulator ${props.machine.acc}. Arrow keys turn the view.`}
        onPointerDown={(event) => (drag.current = { x: event.clientX, y: event.clientY })}
        onPointerMove={(event) => {
          if (!drag.current || !event.buttons) return;
          spin((drag.current.x - event.clientX) * 0.006, (event.clientY - drag.current.y) * 0.005);
          drag.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
        onKeyDown={(event) => {
          const move = { ArrowLeft: [-0.12, 0], ArrowRight: [0.12, 0], ArrowUp: [0, 0.1], ArrowDown: [0, -0.1] }[event.key];
          if (!move) return;
          event.preventDefault();
          spin(move[0], move[1]);
        }}
      >
        <Canvas flat dpr={[1, 2]} frameloop="demand" camera={{ fov: 32 }}>
          <Machine3D {...props} turn={turn} />
        </Canvas>
      </div>
      <p className={styles.hint}>
        Pins up are 1, pins down are 0. Drag to turn the machine.
        {turn !== HOME && <button onClick={() => setTurn(HOME)}>Reset view</button>}
      </p>
    </div>
  );
}

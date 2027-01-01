import { bits, describe, type Machine, type Part, type Step } from "./model";
import styles from "./lesson.module.css";

type Box = [x: number, y: number, w: number, h: number];
type Plan = {
  view: string;
  parts: Record<Exclude<Part, `mem:${number}`>, Box>;
  memory: { x: number; y: number; w: number; h: number; gap: number };
  /** The shared bus that values cross between processor and memory. */
  lane: { axis: "x" | "y"; at: number };
};

export const plans: Record<"wide" | "tall", Plan> = {
  wide: {
    view: "0 0 960 500",
    parts: {
      pc: [30, 60, 190, 100],
      ir: [260, 60, 230, 100],
      decoder: [260, 190, 230, 66],
      acc: [30, 330, 190, 120],
      alu: [260, 320, 230, 140],
    },
    memory: { x: 572, y: 60, w: 88, h: 94, gap: 8 },
    lane: { axis: "x", at: 532 },
  },
  tall: {
    view: "0 0 420 880",
    parts: {
      pc: [14, 40, 188, 96],
      ir: [218, 40, 188, 96],
      decoder: [218, 154, 188, 60],
      acc: [14, 268, 188, 110],
      alu: [218, 260, 188, 126],
    },
    memory: { x: 14, y: 454, w: 94, h: 98, gap: 5 },
    lane: { axis: "y", at: 420 },
  },
};

const cellBox = ({ memory: m }: Plan, n: number): Box => [
  m.x + (n % 4) * (m.w + m.gap),
  m.y + Math.floor(n / 4) * (m.h + m.gap),
  m.w,
  m.h,
];

const boxOf = (plan: Plan, part: Part) =>
  part.startsWith("mem:")
    ? cellBox(plan, Number(part.slice(4)))
    : plan.parts[part as keyof Plan["parts"]];

/** Values leave a byte by the gutter beside it, so the wire never crosses other bytes. */
function route(plan: Plan, from: Part, to: Part) {
  const { axis, at } = plan.lane;
  const { gap } = plan.memory;
  const stub = (part: Part) => {
    const [x, y, w, h] = boxOf(plan, part);
    const centre = [x + w / 2, y + h / 2];
    if (!part.startsWith("mem:")) return [centre];
    const gutter =
      axis === "x" ? [centre[0], y + h + gap / 2] : [x + w + gap / 2, centre[1]];
    return [centre, gutter];
  };
  const a = stub(from);
  const b = stub(to).reverse();
  if (!from.startsWith("mem:") && !to.startsWith("mem:")) return [...a, ...b];
  const onLane = ([x, y]: number[]) => (axis === "x" ? [at, y] : [x, at]);
  return [...a, onLane(a.at(-1)!), onLane(b[0]), ...b];
}

function along(points: number[][], progress: number) {
  const lengths = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]));
  let left = progress * lengths.reduce((a, b) => a + b, 0);
  for (let i = 0; i < lengths.length; i++) {
    if (left <= lengths[i] && lengths[i] > 0) {
      const t = left / lengths[i];
      return points[i].map((v, axis) => v + (points[i + 1][axis] - v) * t);
    }
    left -= lengths[i];
  }
  return points.at(-1)!;
}

export function Board({
  plan,
  machine,
  step,
  progress,
  selected,
  onSelect,
  className,
}: {
  plan: Plan;
  machine: Machine;
  step: Step | null;
  /** How far the travelling value has got, from 0 to 1. */
  progress: number;
  selected?: number;
  onSelect?: (address: number) => void;
  className: string;
}) {
  const active = (part: Part) => step?.from === part || step?.to === part;
  const moving = step && step.from !== step.to;
  const path = moving ? route(plan, step.from, step.to) : null;
  const token = path ? along(path, progress) : null;

  const register = (
    part: keyof Plan["parts"],
    name: string,
    value: string,
    small = "",
  ) => {
    const [x, y, w, h] = plan.parts[part];
    return (
      <g className={styles.part} data-active={active(part)}>
        <rect x={x} y={y} width={w} height={h} rx="6" />
        <text x={x + 10} y={y + 18} className={styles.name}>
          {name}
        </text>
        <text x={x + w / 2} y={y + h / 2 + 16} className={styles.value}>
          {value}
        </text>
        <text x={x + w / 2} y={y + h - 10} className={styles.small}>
          {small}
        </text>
      </g>
    );
  };

  const ir = machine.ir === null ? null : bits(machine.ir);
  const [irX, irY, irW] = plan.parts.ir;
  return (
    <svg
      viewBox={plan.view}
      className={`${styles.board} ${className}`}
      role="group"
      aria-label={`Processor and memory. Program counter ${machine.pc}, accumulator ${machine.acc}.`}
    >
      {path && <polyline points={path.join(" ")} className={styles.wire} />}
      {register("pc", "PROGRAM COUNTER", String(machine.pc), "next address")}
      <g className={styles.part} data-active={active("ir")}>
        <rect x={irX} y={irY} width={irW} height={plan.parts.ir[3]} rx="6" />
        <text x={irX + 10} y={irY + 18} className={styles.name}>
          INSTRUCTION REGISTER
        </text>
        <text x={irX + irW / 2} y={irY + 66} className={styles.value}>
          {ir ? (
            <>
              <tspan className={styles.opcode}>{ir.slice(0, 4)}</tspan>
              <tspan dx="10" className={styles.operand}>
                {ir.slice(4)}
              </tspan>
            </>
          ) : (
            "—"
          )}
        </text>
      </g>
      {register("decoder", "DECODER", machine.decoded || "—")}
      {register("acc", "ACCUMULATOR", String(machine.acc))}
      {register("alu", "ARITHMETIC UNIT", machine.sum || "+ −")}
      {machine.memory.map((value, n) => {
        const [x, y, w, h] = cellBox(plan, n);
        return (
          <g
            key={n}
            className={styles.cell}
            data-active={active(`mem:${n}`)}
            data-next={n === machine.pc && !machine.halted}
            data-selected={n === selected}
            role={onSelect ? "button" : undefined}
            tabIndex={onSelect ? 0 : undefined}
            aria-label={onSelect ? `Byte ${n}, value ${value}` : undefined}
            onClick={onSelect && (() => onSelect(n))}
            onKeyDown={
              onSelect &&
              ((event) => {
                if (event.key !== "Enter" && event.key !== " ") return;
                event.preventDefault();
                onSelect(n);
              })
            }
          >
            <rect x={x} y={y} width={w} height={h} rx="4" />
            <text x={x + 8} y={y + 16} className={styles.name}>
              {n}
            </text>
            <text x={x + w / 2} y={y + h / 2 + 12} className={styles.value}>
              {value}
            </text>
            <text x={x + w / 2} y={y + h - 9} className={styles.small}>
              {value >= 16 ? describe(value) : ""}
            </text>
          </g>
        );
      })}
      {token && progress < 1 && (
        <g transform={`translate(${token[0]} ${token[1]})`} className={styles.token}>
          <rect x="-46" y="-18" width="92" height="36" rx="18" />
          <text y="7">{step!.carries}</text>
        </g>
      )}
    </svg>
  );
}

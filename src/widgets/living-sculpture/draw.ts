/**
 * The Living Sculpture: 128 records and the binary index that finds one of them.
 * Everything here is a pure function of time, so any moment can be drawn still.
 */
export const RECORDS = 128;
export const DEPTH = Math.log2(RECORDS);

export const STAGES = [
  { name: "Scatter", end: 2.2 },
  { name: "Sort", end: 4.3 },
  { name: "Index", end: 6 },
  { name: "Find", end: 9 },
] as const;
export const DURATION = STAGES[STAGES.length - 1].end;

const INK = "23, 20, 15";
const SIGNAL = "214, 60, 23";
const SIZE = 1000;
const LEAF_RADIUS = DEPTH * 48;
const RIM = LEAF_RADIUS + 10;

export const recordNumber = (slot: number) => 1009 + slot * 7;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (value: number) => {
  const t = clamp(value);
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
};
const mix = (from: number, to: number, amount: number) =>
  from + (to - from) * amount;

/** Deterministic noise, so the disorder looks the same on every visit. */
const noise = (seed: number) => {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
};

/** Slot 0 sits just right of twelve o'clock and keys rise clockwise. */
const slotAngle = (slot: number) =>
  -Math.PI / 2 + 0.09 + ((slot + 0.5) / RECORDS) * (Math.PI * 2 - 0.18);
const slotLength = (slot: number) => 26 + (slot / (RECORDS - 1)) * 100;

const scattered = Array.from({ length: RECORDS }, (_, slot) => {
  const radius = Math.sqrt(noise(slot + 1)) * 440;
  const angle = noise(slot + 500) * Math.PI * 2;
  return {
    x: Math.cos(angle) * radius,
    y: Math.sin(angle) * radius,
    turn: noise(slot + 900) * Math.PI,
  };
});

/** The order in which an unindexed search happens to visit records. */
const scanOrder = Array.from(
  { length: RECORDS },
  (_, step) => (step * 53 + 17) % RECORDS,
);
const scanned = (time: number) => Math.floor(clamp(time / 2.2) * 19) + 1;

const nodeRange = (level: number, index: number) => {
  const width = RECORDS >> level;
  return { first: index * width, last: (index + 1) * width - 1 };
};
const nodeAngle = (level: number, index: number) => {
  const { first, last } = nodeRange(level, index);
  return (slotAngle(first) + slotAngle(last)) / 2;
};
const polar = (radius: number, angle: number): [number, number] => [
  Math.cos(angle) * radius,
  Math.sin(angle) * radius,
];

/** How many halvings the search has completed at this moment. */
export const choicesMade = (time: number) =>
  Math.floor(clamp((time - 6.2) / 2.4) * DEPTH + 1e-6);

export const candidatesLeft = (time: number) => RECORDS >> choicesMade(time);

export const stageAt = (time: number) => {
  const index = STAGES.findIndex((stage) => time <= stage.end + 1e-6);
  return index === -1 ? STAGES.length - 1 : index;
};

export function slotAtPoint(x: number, y: number) {
  const radius = Math.hypot(x, y);
  if (radius < 60 || radius > SIZE / 2) return null;
  const turn = Math.atan2(y, x) + Math.PI / 2 - 0.09;
  const wrapped = (turn + Math.PI * 2) % (Math.PI * 2);
  const slot = Math.floor((wrapped / (Math.PI * 2 - 0.18)) * RECORDS);
  return slot >= 0 && slot < RECORDS ? slot : null;
}

export function drawSculpture(
  context: CanvasRenderingContext2D,
  pixels: number,
  time: number,
  target: number,
) {
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, pixels, pixels);
  const scale = pixels / SIZE;
  context.setTransform(scale, 0, 0, scale, pixels / 2, pixels / 2);
  context.lineCap = "butt";

  const made = time > 6.2 ? choicesMade(time) : 0;
  const finding = time > 6.05;
  const range = nodeRange(made, target >> (DEPTH - made));

  if (finding) drawRemainingRange(context, range, made);
  if (time > 4.3) drawIndex(context, time, target, finding, made);
  drawRecords(context, time, target, finding ? range : null, made);
}

function drawRemainingRange(
  context: CanvasRenderingContext2D,
  range: { first: number; last: number },
  made: number,
) {
  const gap = (Math.PI * 2 - 0.18) / RECORDS / 2;
  const from = slotAngle(range.first) - gap;
  const to = slotAngle(range.last) + gap;
  context.beginPath();
  context.moveTo(0, 0);
  context.arc(0, 0, 490, from, to);
  context.closePath();
  context.fillStyle = `rgba(${SIGNAL}, ${made === 0 ? 0.05 : 0.11})`;
  context.fill();
  // Once only one record is left, the record itself is the marker.
  if (made === DEPTH) return;
  context.beginPath();
  context.arc(0, 0, 492, from, to);
  context.strokeStyle = `rgb(${SIGNAL})`;
  context.lineWidth = 5;
  context.stroke();
}

/** The index grows from the records inward: leaves first, root last. */
function drawIndex(
  context: CanvasRenderingContext2D,
  time: number,
  target: number,
  finding: boolean,
  made: number,
) {
  const lit: [number, number][] = [];
  for (let level = 0; level < DEPTH; level++) {
    const grown = ease((time - 4.3 - (DEPTH - 1 - level) * 0.17) / 0.6);
    if (grown === 0) continue;
    for (let child = 0; child < 2 << level; child++) {
      const parent = child >> 1;
      const onPath =
        finding && level < made && child === target >> (DEPTH - level - 1);
      if (onPath) {
        lit.push([level, child]);
        continue;
      }
      const { first, last } = nodeRange(level + 1, child);
      const holdsTarget = target >= first && target <= last;
      const sibling = finding && parent === target >> (DEPTH - level);
      const alpha = !finding
        ? 0.5
        : level < made
          ? sibling
            ? 0.6
            : 0.24
          : holdsTarget || parent === target >> (DEPTH - level)
            ? 0.6
            : made >= level - 1
              ? 0.38
              : 0.24;
      context.strokeStyle = `rgba(${INK}, ${alpha})`;
      context.lineWidth = 1.7;
      traceBranch(context, level, parent, child, grown);
    }
  }
  context.strokeStyle = `rgb(${SIGNAL})`;
  context.lineWidth = 9;
  context.lineJoin = "round";
  for (const [level, child] of lit)
    traceBranch(context, level, child >> 1, child, 1);
  context.beginPath();
  context.arc(0, 0, finding ? 13 : 8 * ease((time - 5.5) / 0.4), 0, Math.PI * 2);
  context.fillStyle = finding ? `rgb(${SIGNAL})` : `rgb(${INK})`;
  context.fill();
}

/** An elbow from parent to child: around the parent's ring, then outward. */
function traceBranch(
  context: CanvasRenderingContext2D,
  level: number,
  parent: number,
  child: number,
  grown: number,
) {
  const from = nodeAngle(level, parent);
  const to = nodeAngle(level + 1, child);
  const inner = level * 48;
  const outer = inner + 48;
  context.beginPath();
  // Drawn from the child inward while growing, so branches rise from records.
  context.moveTo(...polar(outer, to));
  context.lineTo(...polar(mix(outer, inner, clamp(grown * 2)), to));
  if (grown > 0.5 && inner > 0)
    context.arc(0, 0, inner, to, mix(to, from, (grown - 0.5) * 2), to > from);
  context.stroke();
}

function drawRecords(
  context: CanvasRenderingContext2D,
  time: number,
  target: number,
  range: { first: number; last: number } | null,
  made: number,
) {
  const visited = time < 2.2 ? scanOrder.slice(0, scanned(time)) : [];
  for (let slot = 0; slot < RECORDS; slot++) {
    const from = scattered[slot];
    const sorted = ease((time - 2.2 - (slot / RECORDS) * 0.7) / 1.3);
    const angle = slotAngle(slot);
    const length = slotLength(slot);
    const [toX, toY] = polar(RIM + length / 2, angle);
    // Arrive along the short way round from wherever the slip was lying.
    let turn = angle - from.turn;
    turn = Math.atan2(Math.sin(turn * 2), Math.cos(turn * 2)) / 2;

    const found = range !== null && slot === target;
    const inRange =
      range === null || (slot >= range.first && slot <= range.last);
    const checking = slot === visited[visited.length - 1];
    const checked = visited.includes(slot) && !checking;

    context.save();
    context.translate(mix(from.x, toX, sorted), mix(from.y, toY, sorted));
    context.rotate(from.turn + turn * sorted);
    const long = mix(46, length, sorted);
    const wide = found && made === DEPTH ? 17 : mix(9, 8, sorted);
    context.fillStyle =
      (found && made === DEPTH) || checking
        ? `rgb(${SIGNAL})`
        : `rgba(${INK}, ${checked ? 0.2 : inRange ? 0.9 : 0.34})`;
    context.fillRect(-long / 2, -wide / 2, long, wide);
    if (checking) {
      context.strokeStyle = `rgb(${SIGNAL})`;
      context.lineWidth = 4;
      context.strokeRect(-long / 2 - 9, -wide / 2 - 9, long + 18, wide + 18);
    }
    context.restore();
  }
}

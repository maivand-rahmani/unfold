/**
 * The Living Sculpture: 128 records and the binary index that finds one of them.
 * Everything here is a pure function of time, so any moment can be drawn still,
 * in space (scene.ts) or flat (draw.ts).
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

export const recordNumber = (slot: number) => 1009 + slot * 7;

export const clamp = (value: number) => Math.min(1, Math.max(0, value));
export const ease = (value: number) => {
  const t = clamp(value);
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
};
export const mix = (from: number, to: number, amount: number) =>
  from + (to - from) * amount;

/** Deterministic noise, so the disorder looks the same on every visit. */
export const noise = (seed: number) => {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
};

/** Slot 0 sits just right of twelve o'clock and keys rise clockwise. */
export const slotAngle = (slot: number) =>
  -Math.PI / 2 + 0.09 + ((slot + 0.5) / RECORDS) * (Math.PI * 2 - 0.18);
export const slotLength = (slot: number) => 26 + (slot / (RECORDS - 1)) * 100;

/** The order in which an unindexed search happens to visit records. */
export const scanOrder = Array.from(
  { length: RECORDS },
  (_, step) => (step * 53 + 17) % RECORDS,
);
export const scanned = (time: number) => Math.floor(clamp(time / 2.2) * 19) + 1;

export const nodeRange = (level: number, index: number) => {
  const width = RECORDS >> level;
  return { first: index * width, last: (index + 1) * width - 1 };
};
export const nodeAngle = (level: number, index: number) => {
  const { first, last } = nodeRange(level, index);
  return (slotAngle(first) + slotAngle(last)) / 2;
};
/** How many halvings the search has completed at this moment. */
export const choicesMade = (time: number) =>
  Math.floor(clamp((time - 6.2) / 2.4) * DEPTH + 1e-6);

export const candidatesLeft = (time: number) => RECORDS >> choicesMade(time);

export const stageAt = (time: number) => {
  const index = STAGES.findIndex((stage) => time <= stage.end + 1e-6);
  return index === -1 ? STAGES.length - 1 : index;
};

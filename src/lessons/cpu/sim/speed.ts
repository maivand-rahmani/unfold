/** Three things real processors do about speed, small enough to count by hand. */

export const STAGES = ["F", "D", "E"] as const;

/**
 * When each instruction is in each stage. Without a pipeline the next one waits
 * for all three. With one, it follows a cycle behind. A taken jump is only known
 * after it executes, so the instruction after it starts over.
 */
export function pipeline(jumps: boolean[], overlapped: boolean) {
  let start = 0;
  const rows = jumps.map((jump) => {
    const row = start;
    start += overlapped && !jump ? 1 : STAGES.length;
    return row;
  });
  return { rows, cycles: rows.length ? rows.at(-1)! + STAGES.length : 0 };
}

export const LINES = 4;
export const LINE_BYTES = 4;
export const HIT_COST = 1;
export const MISS_COST = 100;

/** A direct-mapped cache: each block of memory has exactly one line it may use. */
export function cache(addresses: number[]) {
  const lines: (number | null)[] = Array(LINES).fill(null);
  const trace = addresses.map((address) => {
    const block = Math.floor(address / LINE_BYTES);
    const line = block % LINES;
    const hit = lines[line] === block;
    lines[line] = block;
    return { address, block, line, hit };
  });
  const hits = trace.filter((t) => t.hit).length;
  return { trace, hits, cost: hits * HIT_COST + (trace.length - hits) * MISS_COST };
}

/** Amdahl: the part that must run in order does not get shorter with more cores. */
export const speedup = (inOrder: number, cores: number) => 1 / (inOrder + (1 - inOrder) / cores);

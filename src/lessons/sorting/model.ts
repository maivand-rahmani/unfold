import {
  choices,
  scene,
  type Exhibition,
  type Frame,
} from "../../shared/lib/trace.ts";

export function sortTrace(input: number[], insertion: boolean) {
  const values = [...input];
  const frames: Frame[] = [];
  let comparisons = 0;
  let swaps = 0;
  function snapshot(title: string, detail: string, active: number[] = []) {
    frames.push(
      scene(
        title,
        `${detail} Comparisons: ${comparisons}. Swaps: ${swaps}.`,
        values.map((value, index) => [`Slot ${index + 1}`, value]),
        active,
      ),
    );
  }
  function compare(left: number, right: number) {
    comparisons++;
    snapshot(
      "Compare adjacent values",
      `Compare ${values[left]} with ${values[right]}.`,
      [left, right],
    );
    if (values[left] <= values[right]) return false;
    [values[left], values[right]] = [values[right], values[left]];
    swaps++;
    snapshot("Swap", "The smaller value moves left.", [left, right]);
    return true;
  }
  snapshot("Start with the input", "Both algorithms receive the same input.");
  if (insertion) {
    for (let end = 1; end < values.length; end++) {
      for (let right = end; right > 0 && compare(right - 1, right); right--) {
        /* Continue toward the head of the sorted prefix. */
      }
    }
  } else {
    for (let end = values.length - 1; end > 0; end--) {
      let moved = false;
      for (let left = 0; left < end; left++)
        moved = compare(left, left + 1) || moved;
      if (!moved) break;
    }
  }
  snapshot("Sorted", "Every adjacent pair is now in nondecreasing order.");
  return { values, comparisons, swaps, frames };
}

export const exhibit: Exhibition = {
  visual: "bars",
  controls: [
    choices("Algorithm", 0, ["Bubble sort", "Insertion sort"]),
    choices("Input", 0, ["Mixed", "Already sorted", "Reverse sorted"]),
  ],
  frames([algorithm, input]) {
    return sortTrace(
      [
        [5, 2, 4, 1, 3],
        [1, 2, 3, 4, 5],
        [5, 4, 3, 2, 1],
      ][input],
      Boolean(algorithm),
    ).frames;
  },
};

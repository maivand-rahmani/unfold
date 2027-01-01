import {
  numbers,
  choices,
  scene,
  type Exhibition,
} from "../../shared/lib/trace.ts";

export const exhibit: Exhibition = {
  visual: "matrix",
  controls: [
    numbers("Buckets", 4, [3, 4, 5, 7]),
    choices("Keys", 0, ["3, 7, 11, 4", "1, 2, 3, 4"]),
  ],
  frames([capacity, input]) {
    const buckets: number[][] = Array.from({ length: capacity }, () => []);
    const keys = input ? [1, 2, 3, 4] : [3, 7, 11, 4];
    const cells = (): [string, string][] =>
      buckets.map((bucket, index) => [
        `Bucket ${index}`,
        bucket.join(" → ") || "Empty",
      ]);
    return [
      scene("Empty table", "Each bucket starts with an empty chain.", cells()),
      ...keys.map((key, index) => {
        const slot = key % capacity;
        const collision = buckets[slot].length > 0;
        buckets[slot].push(key);
        return scene(
          collision ? "Collision" : `Insert ${key}`,
          `${key} mod ${capacity} = ${slot}. ${collision ? "Append to the occupied bucket’s chain." : "Use the empty bucket."} Load factor: ${((index + 1) / capacity).toFixed(2)}.`,
          cells(),
          [slot],
        );
      }),
    ];
  },
};

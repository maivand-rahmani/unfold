import {
  numbers,
  choices,
  scene,
  type Exhibition,
} from "../../shared/exhibition-model.ts";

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
  notes: [
    [
      "Buckets and equality",
      "A hash chooses a bucket. Different keys can choose the same bucket, so a lookup still tests key equality within the selected chain.",
    ],
    [
      "Capacity and distribution",
      "Load factor is entries divided by buckets. A larger table can help, but poor distribution can still create long chains. The integer remainder is deliberately simple to make collisions easy to inspect.",
    ],
  ],
};

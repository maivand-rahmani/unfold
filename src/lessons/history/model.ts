import {
  choices,
  scene,
  type Exhibition,
} from "../../shared/lib/trace.ts";

const artifacts = [
  [
    "1804",
    "Jacquard loom",
    "Punched cards select threads. A reusable physical pattern controls a specialized machine.",
    0,
  ],
  [
    "1837",
    "Analytical Engine",
    "Babbage designs a programmable mechanical computer with a store and a mill. It is never completed in his lifetime.",
    0,
  ],
  [
    "1948",
    "Manchester Baby",
    "An experimental electronic computer runs a program held in its writable memory.",
    0,
  ],
  [
    "1947",
    "Point-contact transistor",
    "A solid-state device demonstrates electrical amplification and helps open a path beyond vacuum tubes.",
    1,
  ],
  [
    "1971",
    "Intel 4004",
    "A commercial microprocessor integrates a programmable CPU on one chip.",
    1,
  ],
  [
    "2012",
    "AlexNet",
    "Large training datasets and GPU computation help a deep neural network win the ImageNet classification challenge.",
    2,
  ],
] as const;

export const exhibit: Exhibition = {
  visual: "timeline",
  controls: [
    choices("Turning points", 0, [
      "All",
      "Programmability",
      "Miniaturization",
      "Machine learning",
    ]),
  ],
  frames([topic]) {
    const timeline = artifacts
      .filter((item) => topic === 0 || item[3] === topic - 1)
      .sort((a, b) => a[0].localeCompare(b[0]));
    return timeline.map(([year, title, detail], index) =>
      scene(
        `${year} · ${title}`,
        detail,
        timeline.map(([label, value]) => [label, value]),
        [index],
      ),
    );
  },
};

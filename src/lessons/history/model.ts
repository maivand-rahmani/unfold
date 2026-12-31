import {
  choices,
  scene,
  type Exhibition,
} from "../../shared/exhibition-model.ts";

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
  notes: [
    [
      "Mechanisms and instructions",
      "Mechanical automation predates electronic computing. An important change was the ability to store and replace instructions in the same kind of memory used for data.",
    ],
    [
      "Integration changes scale",
      "Transistors and integrated circuits eventually let engineers put more switching elements in a smaller space with lower power demands than vacuum-tube machines.",
    ],
    [
      "A selected timeline",
      "These artifacts illustrate distinct changes. They are a curated sample of a worldwide history with many parallel developments.",
    ],
  ],
  source: [
    "Computer History Museum timeline",
    "https://www.computerhistory.org/timeline/",
  ],
};

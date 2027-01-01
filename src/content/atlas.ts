/**
 * The world behind the Atlas, in map units (2400 × 1600). Every link reads
 * "from, because, to".
 */
export const WORLD = { width: 2400, height: 1600 };

export const territories = [
  { name: "Origins", subjects: ["History"], tint: "#e9c98f", ink: "#7a4f1d", label: [330, 175], about: "How calculating machines came to be." },
  { name: "The machine", subjects: ["Hardware and foundations", "Languages and execution", "Operating systems"], tint: "#bfdccb", ink: "#1f5a50", label: [515, 590], about: "What happens between a line of code and the hardware." },
  { name: "Structures", subjects: ["Algorithms", "Data structures", "Databases"], tint: "#e8c6d2", ink: "#74294f", label: [1420, 190], about: "Ways to arrange information so it can be found again." },
  { name: "Across the distance", subjects: ["Networking", "Software engineering", "Distributed systems"], tint: "#c3d3ee", ink: "#274a86", label: [1395, 1465], about: "Work and history spread across many places." },
  { name: "Intelligence", subjects: ["AI"], tint: "#f1bfa8", ink: "#8f2f17", label: [2120, 865], about: "Machines that learn from data." },
] as const;

type Territory = (typeof territories)[number]["name"];

/** Every Library subject lives in exactly one territory. */
export const territoryOf = (subject: string) =>
  territories.find((t) => (t.subjects as readonly string[]).includes(subject))!;

/** Landmasses as rough ellipses. The seed gives each its own coastline. */
export const isles: {
  in: Territory;
  x: number;
  y: number;
  rx: number;
  ry: number;
  seed: number;
}[] = [
  { in: "Origins", x: 330, y: 300, rx: 225, ry: 190, seed: 3 },
  { in: "The machine", x: 515, y: 905, rx: 385, ry: 400, seed: 11 },
  { in: "Structures", x: 1420, y: 500, rx: 590, ry: 370, seed: 5 },
  { in: "Across the distance", x: 1080, y: 1300, rx: 190, ry: 165, seed: 21 },
  { in: "Across the distance", x: 1390, y: 1045, rx: 180, ry: 150, seed: 8 },
  { in: "Across the distance", x: 1715, y: 1290, rx: 200, ry: 165, seed: 17 },
  { in: "Intelligence", x: 2120, y: 1135, rx: 230, ry: 350, seed: 2 },
];

export const places: Record<string, { x: number; y: number }> = {
  history: { x: 330, y: 310 },
  cpu: { x: 420, y: 720 },
  memory: { x: 700, y: 820 },
  programs: { x: 330, y: 1020 },
  "operating-systems": { x: 640, y: 1130 },
  recursion: { x: 1080, y: 500 },
  sorting: { x: 1410, y: 290 },
  trees: { x: 1320, y: 610 },
  "hash-tables": { x: 1790, y: 380 },
  "database-indexing": { x: 1680, y: 660 },
  internet: { x: 1080, y: 1300 },
  git: { x: 1390, y: 1050 },
  "distributed-systems": { x: 1715, y: 1290 },
  "neural-networks": { x: 2120, y: 990 },
  transformer: { x: 2130, y: 1300 },
};

export const links = [
  { from: "history", to: "cpu", why: "Stored-program machines are the ancestors of today's processors." },
  { from: "history", to: "neural-networks", why: "The idea of an artificial neuron dates from the 1940s." },
  { from: "cpu", to: "memory", why: "A processor fetches its instructions and data from memory." },
  { from: "cpu", to: "programs", why: "A program finally runs as instructions that a processor carries out." },
  { from: "cpu", to: "operating-systems", why: "The operating system decides which process the processor runs next." },
  { from: "memory", to: "operating-systems", why: "The operating system hands out memory and keeps processes apart." },
  { from: "memory", to: "recursion", why: "Each call that has not returned holds a frame on the stack." },
  { from: "recursion", to: "trees", why: "A tree is made of smaller trees, so walking one is naturally recursive." },
  { from: "recursion", to: "sorting", why: "Merge sort and quicksort work by sorting smaller pieces." },
  { from: "trees", to: "database-indexing", why: "B+ trees are the usual structure behind database indexes." },
  { from: "sorting", to: "database-indexing", why: "An index keeps keys in order, which also answers range queries." },
  { from: "hash-tables", to: "database-indexing", why: "Some databases offer hash indexes for exact-match lookups." },
  { from: "hash-tables", to: "git", why: "Git finds every object by a hash of its content." },
  { from: "trees", to: "git", why: "Each Git commit points to a tree of files and folders." },
  { from: "operating-systems", to: "internet", why: "Programs reach the network through sockets the operating system provides." },
  { from: "internet", to: "distributed-systems", why: "Replicas talk over a network that can delay or lose messages." },
  { from: "database-indexing", to: "distributed-systems", why: "A replicated database keeps its data and indexes on several machines." },
  { from: "neural-networks", to: "transformer", why: "A transformer is a neural network built around attention." },
];

/**
 * Ideas that more than one exhibition turns on. Each sits on the map between the
 * exhibitions it joins, and each use says how the idea shows up there.
 */
export const ideas: {
  name: string;
  x: number;
  y: number;
  about: string;
  uses: Record<string, string>;
}[] = [
  {
    name: "Stored programs",
    x: 270,
    y: 545,
    about: "Instructions are kept in memory as numbers, just like the data they work on.",
    uses: {
      history: "Keeping instructions in memory meant a new task needed no rewiring.",
      cpu: "The same byte is an instruction or a number, depending on how it is read.",
      programs: "Source code has to become instructions before a machine can run it.",
    },
  },
  {
    name: "Addresses",
    x: 690,
    y: 615,
    about: "A number that says where something is, so it can be reached without looking for it.",
    uses: {
      memory: "Every byte has a number, and that number is how you reach it.",
      cpu: "The program counter and the instructions name bytes by their addresses.",
      "hash-tables": "A hash turns a key into the number of a bucket, so you can jump to it.",
    },
  },
  {
    name: "Call stack",
    x: 880,
    y: 670,
    about: "The record of which calls are still waiting, newest on top.",
    uses: {
      memory: "The stack is a region of memory that grows and shrinks with calls.",
      recursion: "Each call that has not returned keeps its own frame.",
      "operating-systems": "Every thread the system runs has a stack of its own.",
    },
  },
  {
    name: "Pages",
    x: 880,
    y: 985,
    about: "Moving and managing storage in fixed-size blocks instead of single bytes.",
    uses: {
      memory: "Memory is handed out and mapped in pages.",
      "operating-systems": "Page tables let each process see memory of its own.",
      "database-indexing": "A database reads whole pages, so one tree node holds many keys.",
    },
  },
  {
    name: "Keeping order",
    x: 1560,
    y: 475,
    about: "Values held in order can be searched by ruling out whole ranges.",
    uses: {
      sorting: "Sorting puts the values in order once so that later searches are cheap.",
      trees: "A search tree keeps order while values are still arriving.",
      "database-indexing": "Ordered keys answer ranges as well as exact matches.",
    },
  },
  {
    name: "Divide and conquer",
    x: 1180,
    y: 370,
    about: "Solve a problem by solving smaller copies of it.",
    uses: {
      recursion: "A function calls itself on a smaller problem until a base case.",
      sorting: "Merge sort and quicksort sort smaller pieces and put them together.",
      trees: "Each subtree is itself a tree, searched the same way.",
    },
  },
  {
    name: "Hashing",
    x: 1880,
    y: 570,
    about: "Turning content of any size into a short number that stands for it.",
    uses: {
      "hash-tables": "The hash of a key picks its bucket.",
      "database-indexing": "A hash index finds exact matches but cannot walk a range.",
      git: "Every object is named by a hash of its content.",
    },
  },
  {
    name: "Many things at once",
    x: 900,
    y: 1170,
    about: "Keeping work correct when several activities overlap and none can assume it is alone.",
    uses: {
      "operating-systems": "Processes take turns on the processor and can be interrupted at any point.",
      "distributed-systems": "Machines act at the same time and learn of each other late.",
    },
  },
  {
    name: "Unreliable messages",
    x: 1395,
    y: 1300,
    about: "A message can be delayed, lost or arrive twice, and the sender may never know which.",
    uses: {
      internet: "Lost packets are noticed and sent again.",
      "distributed-systems": "A silent replica may be down, slow or cut off.",
    },
  },
  {
    name: "Merging histories",
    x: 1650,
    y: 1105,
    about: "Bringing together changes that were made apart.",
    uses: {
      git: "A three-way merge compares both branches with their common ancestor.",
      "distributed-systems": "Replicas that accepted writes apart have to reconcile them.",
    },
  },
  {
    name: "Learning from data",
    x: 1930,
    y: 855,
    about: "Adjusting a model until its answers fit examples, instead of writing the rule by hand.",
    uses: {
      history: "The shift from programmed rules to trained models took decades.",
      "neural-networks": "Weights are adjusted to reduce the error on examples.",
      transformer: "Attention and the rest of the network are trained from large bodies of text.",
    },
  },
  {
    name: "Weighted sums",
    x: 2250,
    y: 1145,
    about: "Multiply each input by how much it matters, then add.",
    uses: {
      "neural-networks": "A neuron sums its weighted inputs before its activation.",
      transformer: "Attention gives each token a weighted sum of the others.",
    },
  },
];

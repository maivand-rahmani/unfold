/**
 * The map behind the Atlas. Positions are percentages of the chart, with a
 * second set for tall screens. Every link reads "from, because, to".
 */
export type Point = readonly [number, number];

export const territories = [
  { name: "Origins", color: "#8a5a2b", label: [10, 9], tall: [27, 2.5] },
  { name: "The machine", color: "#2f6468", label: [24, 35], tall: [50, 14.5] },
  { name: "Structures", color: "#7a3d6a", label: [64, 13], tall: [50, 39.5] },
  { name: "Across the distance", color: "#33568f", label: [55, 71], tall: [50, 69] },
  { name: "Intelligence", color: "#a23f2a", label: [88, 62], tall: [50, 88.5] },
] as const;

type Territory = (typeof territories)[number]["name"];

export const places: Record<string, { in: Territory; at: Point; tall: Point }> = {
  history: { in: "Origins", at: [10, 17], tall: [27, 7] },
  cpu: { in: "The machine", at: [14, 44], tall: [27, 19] },
  memory: { in: "The machine", at: [33, 46], tall: [73, 23] },
  programs: { in: "The machine", at: [12, 66], tall: [27, 28] },
  "operating-systems": { in: "The machine", at: [30, 80], tall: [73, 33] },
  recursion: { in: "Structures", at: [47, 24], tall: [27, 44] },
  sorting: { in: "Structures", at: [66, 22], tall: [73, 48] },
  trees: { in: "Structures", at: [55, 42], tall: [27, 53] },
  "hash-tables": { in: "Structures", at: [83, 30], tall: [73, 58] },
  "database-indexing": { in: "Structures", at: [73, 50], tall: [27, 63] },
  internet: { in: "Across the distance", at: [48, 88], tall: [27, 73.5] },
  git: { in: "Across the distance", at: [56, 61], tall: [73, 78] },
  "distributed-systems": { in: "Across the distance", at: [72, 81], tall: [27, 83] },
  "neural-networks": { in: "Intelligence", at: [90, 70], tall: [73, 92.5] },
  transformer: { in: "Intelligence", at: [90, 88], tall: [27, 96.5] },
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

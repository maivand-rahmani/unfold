/**
 * The world behind the Atlas, in map units (2400 × 1600). Every link reads
 * "from, because, to".
 */
export const WORLD = { width: 2400, height: 1600 };

export const territories = [
  { name: "Origins", tint: "#e9c98f", ink: "#7a4f1d", label: [330, 175], about: "How calculating machines came to be." },
  { name: "The machine", tint: "#bfdccb", ink: "#1f5a50", label: [515, 590], about: "What happens between a line of code and the hardware." },
  { name: "Structures", tint: "#e8c6d2", ink: "#74294f", label: [1420, 190], about: "Ways to arrange information so it can be found again." },
  { name: "Across the distance", tint: "#c3d3ee", ink: "#274a86", label: [1395, 1465], about: "Work and history spread across many places." },
  { name: "Intelligence", tint: "#f1bfa8", ink: "#8f2f17", label: [2120, 865], about: "Machines that learn from data." },
] as const;

type Territory = (typeof territories)[number]["name"];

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

export const places: Record<string, { in: Territory; x: number; y: number }> = {
  history: { in: "Origins", x: 330, y: 310 },
  cpu: { in: "The machine", x: 420, y: 720 },
  memory: { in: "The machine", x: 700, y: 820 },
  programs: { in: "The machine", x: 330, y: 1020 },
  "operating-systems": { in: "The machine", x: 640, y: 1130 },
  recursion: { in: "Structures", x: 1080, y: 500 },
  sorting: { in: "Structures", x: 1410, y: 290 },
  trees: { in: "Structures", x: 1320, y: 610 },
  "hash-tables": { in: "Structures", x: 1790, y: 380 },
  "database-indexing": { in: "Structures", x: 1680, y: 660 },
  internet: { in: "Across the distance", x: 1080, y: 1300 },
  git: { in: "Across the distance", x: 1390, y: 1050 },
  "distributed-systems": { in: "Across the distance", x: 1715, y: 1290 },
  "neural-networks": { in: "Intelligence", x: 2120, y: 990 },
  transformer: { in: "Intelligence", x: 2130, y: 1300 },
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

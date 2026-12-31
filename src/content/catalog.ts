import type { LessonMetadata } from "@/entities/lesson";
import { metadata as databaseIndexing } from "@/lessons/database-indexing/metadata";

const entry = (
  slug: string,
  title: string,
  domain: string,
  color: string,
  summary: string,
  concepts: string[],
): LessonMetadata => ({ slug, title, domain, color, summary, concepts });

export const lessons = [
  entry(
    "history",
    "The History of Computing",
    "History",
    "#a14c33",
    "Travel from mechanical calculation to programmable machines and learning systems.",
    ["Automation", "Stored programs", "Transistors"],
  ),
  entry(
    "cpu",
    "Inside a CPU",
    "Computer architecture",
    "#466462",
    "Follow a small program through fetch, decode, and execute.",
    ["Registers", "Instructions", "Program counter"],
  ),
  entry(
    "memory",
    "How Memory Works",
    "Fundamentals",
    "#66507a",
    "Allocate bytes and see what an address actually points to.",
    ["Addresses", "RAM", "Stack and heap"],
  ),
  entry(
    "programs",
    "How Programs Run",
    "Languages and execution",
    "#83553a",
    "Translate an expression into instructions and run it on a stack machine.",
    ["Compilation", "Bytecode", "Runtime"],
  ),
  entry(
    "sorting",
    "Sorting Algorithms",
    "Algorithms",
    "#a75530",
    "Compare two ways of putting the same values in order.",
    ["Bubble sort", "Insertion sort", "Comparisons"],
  ),
  entry(
    "trees",
    "Trees",
    "Data structures",
    "#496849",
    "Build a search tree and observe how insertion order reshapes the search.",
    ["Hierarchy", "Binary search trees", "Traversal"],
  ),
  entry(
    "hash-tables",
    "How Hash Tables Work",
    "Data structures",
    "#524ba0",
    "Map keys into buckets and see where collisions come from.",
    ["Buckets", "Collisions", "Load factor"],
  ),
  entry(
    "recursion",
    "Understanding Recursion",
    "Algorithms",
    "#835565",
    "Follow calls into a smaller problem and watch the results return.",
    ["Call stack", "Base case", "Termination"],
  ),
  entry(
    "operating-systems",
    "How Operating Systems Work",
    "Operating systems",
    "#655744",
    "Time-slice a processor among runnable processes.",
    ["Scheduling", "Round robin", "Time quantum"],
  ),
  databaseIndexing,
  entry(
    "internet",
    "How the Internet Works",
    "Networking",
    "#336775",
    "Follow a web request from name resolution to the returning response.",
    ["DNS", "HTTPS", "Packets"],
  ),
  entry(
    "git",
    "Git: A Time Machine for Code",
    "Software engineering",
    "#994537",
    "Follow divergent work and inspect how a merge brings it together.",
    ["Commits", "Branches", "Three-way merge"],
  ),
  entry(
    "distributed-systems",
    "How Distributed Systems Work",
    "System architecture",
    "#43645a",
    "Change replica latency and availability to observe when a quorum acknowledges a write.",
    ["Replication", "Quorum", "Availability"],
  ),
  entry(
    "neural-networks",
    "Neural Networks",
    "AI",
    "#8d4764",
    "Change weights and observe the decision made by a small network.",
    ["Weights", "Activation", "Predictions"],
  ),
  entry(
    "transformer",
    "Inside a Transformer",
    "AI",
    "#554e88",
    "Follow token vectors through a worked self-attention example.",
    ["Embeddings", "Attention", "Softmax"],
  ),
];

const journeyDefinitions = [
  {
    title: "Inside the Machine",
    slug: "inside-the-machine",
    color: "#456461",
    question: "What happens between a line of code and a running program?",
    lessons: ["cpu", "memory", "programs", "operating-systems"],
  },
  {
    title: "The Architecture of Information",
    slug: "architecture-of-information",
    color: "#ac4e31",
    question: "How do we arrange information so that we can find it again?",
    lessons: [
      "sorting",
      "recursion",
      "trees",
      "hash-tables",
      "database-indexing",
    ],
  },
  {
    title: "From Computers to Intelligence",
    slug: "computers-to-intelligence",
    color: "#66517c",
    question:
      "How did machines progress from carrying out instructions to learning from data?",
    lessons: ["history", "neural-networks", "transformer"],
  },
];

export const journeys = journeyDefinitions
  .map((journey) => ({
    ...journey,
    lessons: journey.lessons.filter((slug) =>
      lessons.some((lesson) => lesson.slug === slug),
    ),
  }))
  .filter((journey) => journey.lessons.length > 0);

export const lessonHref = (slug: string) => `/lessons/${slug}`;

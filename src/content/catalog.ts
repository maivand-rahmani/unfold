import type { LessonMetadata } from "../entities/lesson.ts";
import { metadata as databaseIndexing } from "../lessons/database-indexing/metadata.ts";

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
    "Hardware and foundations",
    "#466462",
    "Follow a small program through fetch, decode, and execute.",
    ["Registers", "Instructions", "Program counter"],
  ),
  entry(
    "memory",
    "How Memory Works",
    "Hardware and foundations",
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
    "Distributed systems",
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

/** Each stop says why it follows the one before it. The first says why to start. */
const journeyDefinitions = [
  {
    title: "Inside the Machine",
    slug: "inside-the-machine",
    question: "What happens between a line of code and a running program?",
    intro:
      "Start at the processor and widen the view until many programs share one machine.",
    stops: [
      ["cpu", "Start with the part that does the work, one instruction at a time."],
      ["memory", "Those instructions and their values have to live somewhere."],
      ["programs", "Now see how a line you wrote becomes such instructions."],
      ["operating-systems", "Many programs want the same processor and memory at once."],
    ],
  },
  {
    title: "The Architecture of Information",
    slug: "architecture-of-information",
    question: "How do we arrange information so that we can find it again?",
    intro:
      "From putting values in order to the structure a database walks to find one row.",
    stops: [
      ["sorting", "Order is the simplest help a search can get."],
      ["recursion", "Splitting a problem into smaller copies of itself is a tool you will need next."],
      ["trees", "A tree is made of smaller trees, and keeps order while it grows."],
      ["hash-tables", "A different bargain: give up order and jump straight to a bucket."],
      ["database-indexing", "Databases put these trade-offs to work on data too large to read in full."],
    ],
  },
  {
    title: "From Computers to Intelligence",
    slug: "computers-to-intelligence",
    question:
      "How did machines progress from carrying out instructions to learning from data?",
    intro: "A short walk from calculating engines to models that weigh words.",
    stops: [
      ["history", "First, what the machines could do and what changed."],
      ["neural-networks", "Instead of writing the rule, adjust weights until the answers fit."],
      ["transformer", "A particular network that lets each word look at the others."],
    ],
  },
  {
    title: "The Life of a Web Request",
    slug: "life-of-a-web-request",
    question: "Where does your request go after you press Enter?",
    intro:
      "Follow it out across the network, into a database, and on to the copies that keep it safe.",
    stops: [
      ["internet", "The request has to find a server and reach it."],
      ["database-indexing", "The server often has to find one record to answer."],
      ["distributed-systems", "One machine can fail, so the data lives on several."],
    ],
  },
];

export const journeys = journeyDefinitions.map((journey) => ({
  ...journey,
  lessons: journey.stops.map(([slug]) => slug),
}));

export const lessonHref = (slug: string) => `/lessons/${slug}`;

import type { Journey } from "../entities/journey.ts";
import { lessons } from "./generated/lessons.ts";

export { lessons };

/** Each stop says why it follows the one before it. The first says why to start. */
const journeyDefinitions: Omit<Journey, "lessons">[] = [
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

export const journeys: Journey[] = journeyDefinitions.map((journey) => ({
  ...journey,
  lessons: journey.stops.map(([slug]) => slug),
}));

export const lessonHref = (slug: string) => `/lessons/${slug}`;

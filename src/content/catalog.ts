import type { LessonMetadata } from "@/entities/lesson";
import { metadata as databaseIndexing } from "@/lessons/database-indexing/metadata";

const entry = (slug: string, title: string, domain: string, color: string, summary: string, concepts: string[]): LessonMetadata =>
  ({ slug, title, domain, color, summary, concepts });

export const lessons = [
  entry("cpu", "Inside a CPU", "Computer architecture", "#466462", "Follow a small program through fetch, decode, and execute.", ["Registers", "Instructions", "Program counter"]),
  entry("sorting", "Sorting Algorithms", "Algorithms", "#a75530", "Compare two ways of putting the same values in order.", ["Bubble sort", "Insertion sort", "Comparisons"]),
  databaseIndexing,
];

const journeyDefinitions = [
  { title: "Inside the Machine", slug: "inside-the-machine", color: "#456461", question: "What happens between a line of code and a running program?", lessons: ["cpu", "memory", "programs", "operating-systems"] },
  { title: "The Architecture of Information", slug: "architecture-of-information", color: "#ac4e31", question: "How do we arrange information so that we can find it again?", lessons: ["sorting", "recursion", "trees", "hash-tables", "database-indexing"] },
  { title: "From Computers to Intelligence", slug: "computers-to-intelligence", color: "#66517c", question: "How did machines progress from carrying out instructions to learning from data?", lessons: ["history", "neural-networks", "transformer"] },
];

export const journeys = journeyDefinitions.map(journey => ({
  ...journey,
  lessons: journey.lessons.filter(slug => lessons.some(lesson => lesson.slug === slug)),
})).filter(journey => journey.lessons.length > 0);

export const lessonHref = (slug: string) => `/lessons/${slug}`;

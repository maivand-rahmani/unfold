import { metadata as databaseIndexing } from "@/lessons/database-indexing/metadata";

export const lessons = [databaseIndexing];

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

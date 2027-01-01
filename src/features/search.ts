/** Search over ideas, exhibitions and journeys, using only catalog metadata. */
import { journeys, lessons } from "../content/catalog.ts";

/** Words a visitor might type that an idea's own name does not contain. */
const also: Record<string, string> = {
  "Stack and heap": "memory allocation",
  Addresses: "memory pointer",
  RAM: "memory",
  "Call stack": "memory function frame",
  "B+ trees": "index database search",
  "Binary search trees": "bst",
  Buckets: "hash map dictionary",
  DNS: "domain name",
  Packets: "network",
  Quorum: "consensus replication",
  Attention: "llm language model",
  Bytecode: "virtual machine compiler",
  "Round robin": "process scheduler",
};

const matcher = (query: string) => {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return (...fields: string[]) => {
    const text = fields.join(" ").toLowerCase();
    return words.length > 0 && words.every((word) => text.includes(word));
  };
};

export const ideas = lessons
  .flatMap((lesson) => lesson.concepts.map((name) => ({ name, lesson })))
  .sort((a, b) => a.name.localeCompare(b.name, "en"));

export function search(query: string) {
  const matches = matcher(query);
  return {
    ideas: ideas.filter(({ name }) => matches(name, also[name] ?? "")),
    exhibitions: lessons.filter((lesson) =>
      matches(lesson.title, lesson.summary, lesson.domain, ...lesson.concepts),
    ),
    journeys: journeys.filter((journey) =>
      matches(journey.title, journey.question, journey.intro),
    ),
  };
}

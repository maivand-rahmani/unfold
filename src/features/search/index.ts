/** Search over ideas, exhibitions and journeys, using only catalog metadata. */
import { ideas as shared } from "../../content/atlas.ts";
import { journeys, lessons } from "../../content/catalog.ts";
import { ideasOf } from "../../entities/concept.ts";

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

export const ideas = ideasOf(lessons);

export function search(query: string) {
  const matches = matcher(query);
  const exhibitions = lessons.filter((lesson) =>
    matches(
      lesson.title,
      lesson.summary,
      lesson.domain,
      ...lesson.concepts,
      ...(lesson.tags ?? []),
    ),
  );
  const found = ideas.filter(({ name }) => matches(name, also[name] ?? ""));
  const reached = new Set(exhibitions.map((lesson) => lesson.slug));
  return {
    ideas: found,
    // Ideas that join exhibitions, where no single exhibition already names them.
    connections: shared.filter(
      (idea) =>
        matches(idea.name, idea.about) && !found.some(({ name }) => name === idea.name),
    ),
    exhibitions,
    // A journey is related when its own words match or it passes a match.
    journeys: journeys.filter(
      (journey) =>
        matches(journey.title, journey.question, journey.intro) ||
        journey.lessons.some((slug) => reached.has(slug)),
    ),
  };
}

import {
  choices,
  scene,
  type Exhibition,
} from "../../shared/exhibition-model.ts";

export function mergeLine(base: string, ours: string, theirs: string) {
  if (ours === theirs) return ours;
  if (ours === base) return theirs;
  if (theirs === base) return ours;
  return null;
}

export const exhibit: Exhibition = {
  visual: "tree",
  controls: [choices("Changes", 0, ["Different lines", "Same line"])],
  frames([overlap]) {
    const base = ["Title: Unfold", "Color: Sand"];
    const ours = ["Title: Unfold Museum", base[1]];
    const theirs = overlap
      ? ["Title: Computation Museum", base[1]]
      : [base[0], "Color: Rust"];
    const merged = base.map((line, index) =>
      mergeLine(line, ours[index], theirs[index]),
    );
    const cells = (lines: string[]): [string, string][] =>
      lines.map((line, index) => [`Line ${index + 1}`, line]);
    return [
      scene(
        "Common ancestor A",
        "Both branches start from this saved snapshot.",
        cells(base),
      ),
      scene(
        "Commit B on main",
        "The main branch points to a new child of A.",
        cells(ours),
        [0],
      ),
      scene(
        "Commit C on exhibit",
        "Another branch points to a different child of A.",
        cells(theirs),
        [overlap ? 0 : 1],
      ),
      scene(
        merged.includes(null)
          ? "Merge needs a resolution"
          : "Create merge commit M",
        merged.includes(null)
          ? "Both branches changed the same line differently. Resolve it before recording a merge commit."
          : "The changes can be combined. M has B and C as parents.",
        merged.map((line, index) => [`Line ${index + 1}`, line ?? "Conflict"]),
        overlap ? [0] : [0, 1],
      ),
    ];
  },
  notes: [
    [
      "Commits and branches",
      "A Git commit references a snapshot tree and zero or more parents. A branch is a movable reference to a commit.",
    ],
    [
      "Three-way merge",
      "When reconciling divergent changes, Git can compare the current branch, the incoming branch, and a common ancestor. This experiment compares two fixed line slots. Git’s full merge handles changes across files and surrounding context.",
    ],
  ],
  source: [
    "Pro Git on branching and merging",
    "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging",
  ],
};

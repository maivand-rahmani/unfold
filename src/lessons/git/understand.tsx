/** The technical explanation, kept apart from the model so it can be translated. */
export function Understand() {
  return (
    <>
      <section>
        <h2>Commits and branches</h2>
        <p>A Git commit references a snapshot tree and zero or more parents. A branch is a movable reference to a commit.</p>
      </section>
      <section>
        <h2>Three-way merge</h2>
        <p>When reconciling divergent changes, Git can compare the current branch, the incoming branch, and a common ancestor. This experiment compares two fixed line slots. Git’s full merge handles changes across files and surrounding context.</p>
      </section>
      <a href="https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging">Pro Git on branching and merging ↗</a>
    </>
  );
}

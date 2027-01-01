/** The technical explanation, kept apart from the model so it can be translated. */
const diagram = `      B  (main)
     / \\
A ──┤   M  merge: parents B, C
     \\ /
      C  (exhibit)`;

const code = `const merge = (base, ours, theirs) =>
  ours === theirs ? ours : ours === base ? theirs : theirs === base ? ours : "CONFLICT";
console.log(merge("Sand", "Sand", "Rust")); // → Rust
console.log(merge("Sand", "Moss", "Rust")); // → CONFLICT`;

export function Understand() {
  return (
    <>
      <section>
        <h2>Snapshots that point back</h2>
        <p>A <strong>commit</strong> records a snapshot of the files and which commit or commits came before it. A <strong>branch</strong> is just a movable name pointing at one commit, which is why creating one is cheap.</p>
      </section>
      <figure>
        <pre role="img" aria-label="A common ancestor, two branches and a merge commit">{diagram}</pre>
        <figcaption>M remembers both lines of work.</figcaption>
      </figure>
      <section>
        <h2>Three versions, not two</h2>
        <p>When two branches have diverged, Git compares their tips with their <strong>common ancestor</strong>. If only one side changed something, that change wins. If both changed it the same way, it is kept once. If they changed it differently, Git cannot guess, and marks a <strong>conflict</strong>.</p>
        <p>A conflicted file shows the current branch between <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code> and <code>=======</code>, and the incoming one down to <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code>. You edit the result, stage it and commit.</p>
      </section>
      <section>
        <h2>The three-way rule for one line</h2>
        <pre tabIndex={0}><code>{code}</code></pre>
        <p>Without the base there is no way to tell which side changed.</p>
      </section>
      <section>
        <h2>What this model leaves out</h2>
        <p>Git merges whole trees of files, matches up nearby lines, follows renames and can handle more than one common ancestor.</p>
      </section>
      <section>
        <h2>Sources</h2>
        <ul>
          <li><a href="https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging">Pro Git: basic branching and merging ↗</a></li>
        </ul>
      </section>
    </>
  );
}

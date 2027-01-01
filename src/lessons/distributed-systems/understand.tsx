/** The technical explanation, kept apart from the model so it can be translated. */
const diagram = `coordinator ─▶ A  ✓ 10 ms
coordinator ─▶ B  ✓ 45 ms  ← done
coordinator ─▶ C  … 60 ms`;

const code = `const confirmedAt = (arrivals, w) => [...arrivals].sort((a, b) => a - b)[w - 1];
console.log(confirmedAt([10, 120, 60], 2)); // → 60
console.log(confirmedAt([10, Infinity, Infinity], 2)); // → Infinity`;

export function Understand() {
  return (
    <>
      <section>
        <h2>Copies that answer at different times</h2>
        <p>Keeping <strong>replicas</strong> of data lets a system survive a lost machine. It also means deciding how many must answer before an operation counts.</p>
      </section>
      <figure>
        <pre role="img" aria-label="A write confirmed once two of three replicas answer">{diagram}</pre>
        <figcaption>With W = 2, the slowest replica does not hold up the write.</figcaption>
      </figure>
      <section>
        <h2>Quorums</h2>
        <p>With N copies, wait for W of them on a write and R on a read. If R + W &gt; N, any read set shares at least one replica with any write set. With N = 3, W = 2, R = 2, one slow or dead replica can be ignored.</p>
        <p>Smaller R or W answers sooner but gives up that overlap. Amazon's Dynamo paper also describes a <strong>sloppy quorum</strong>: when a home replica is unreachable, another node takes the write and hands it back later. That keeps writes available, and the overlap is no longer guaranteed.</p>
      </section>
      <section>
        <h2>When is a write confirmed?</h2>
        <pre tabIndex={0}><code>{code}</code></pre>
        <p>The answer is the W-th fastest reply. Infinity means never, under this policy.</p>
      </section>
      <section>
        <h2>What this model leaves out</h2>
        <p>Overlap alone does not make reads consistent. Real systems also order versions, repair stale copies, retry and cope with concurrent writers.</p>
      </section>
      <section>
        <h2>Sources</h2>
        <ul>
          <li><a href="https://www.cs.princeton.edu/courses/archive/fall15/cos518/papers/dynamo.pdf">DeCandia and others: Dynamo, Amazon’s highly available key-value store ↗</a></li>
        </ul>
      </section>
    </>
  );
}

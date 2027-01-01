/** The technical explanation, kept apart from the model so it can be translated. */
const diagram = `time  0  2  4  6  8  10 11 12
runs  A  B  C  A  B  C  A`;

const code = `const queue = [["A", 5], ["B", 4], ["C", 3]];
const order = [];
while (queue.length) {
  const [name, left] = queue.shift();
  order.push(name);
  if (left > 2) queue.push([name, left - 2]);
}
console.log(order.join("")); // → ABCABCA`;

export function Understand() {
  return (
    <>
      <section>
        <h2>One processor, many programs</h2>
        <p>A core runs one instruction stream at a time. The <strong>scheduler</strong> decides which ready process gets it. A timer interrupts the running one so the system can take the processor back.</p>
      </section>
      <figure>
        <pre role="img" aria-label="Timeline of three processes taking turns">{diagram}</pre>
        <figcaption>Quantum 2, with bursts A = 5, B = 4, C = 3.</figcaption>
      </figure>
      <section>
        <h2>Round robin</h2>
        <p>Run the first process in the queue for one <strong>time slice</strong>, or <strong>quantum</strong>, then move it to the back if it still has work.</p>
        <p><strong>Response time</strong> is how long a job waits before it first runs, and short slices keep it low. But each <strong>context switch</strong> saves and restores state and cools the processor's caches. Make the slice too short and switching dominates; too long and the system stops feeling responsive.</p>
        <p>For the timeline above, A, B and C first run at 0, 2 and 4, an average response of 2. Running each to completion would give 0, 5 and 9.</p>
      </section>
      <section>
        <h2>A round-robin scheduler</h2>
        <pre tabIndex={0}><code>{code}</code></pre>
        <p>Replace both 2s with 5 and each job runs once, in arrival order.</p>
      </section>
      <section>
        <h2>What this model leaves out</h2>
        <p>All jobs arrive at once, never wait for input or output and switch for free. Real schedulers also weigh priority and several cores.</p>
      </section>
      <section>
        <h2>Sources</h2>
        <ul>
          <li><a href="https://pages.cs.wisc.edu/~remzi/OSFEP/cpu-sched.pdf">Operating Systems: Three Easy Pieces, CPU scheduling ↗</a></li>
        </ul>
      </section>
    </>
  );
}

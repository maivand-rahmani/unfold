/** The technical explanation, kept apart from the model so it can be translated. */
export function Understand() {
  return (
    <>
      <section>
        <h2>Round robin</h2>
        <p>Run the first ready process for up to one quantum. When its time expires and it still needs CPU time, put it at the back of the queue.</p>
      </section>
      <section>
        <h2>What changes with the quantum</h2>
        <p>Short slices give other ready work an earlier turn but increase opportunities for context-switch overhead. This single-core model assumes all jobs arrive at time zero with fixed CPU bursts and no I/O or switching costs.</p>
      </section>
    </>
  );
}

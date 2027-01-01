/** The technical explanation, kept apart from the model so it can be translated. */
export function Understand() {
  return (
    <>
      <section>
        <h2>The search invariant</h2>
        <p>Every key in a left subtree is smaller than its parent and every right key is larger in this unique-key model. A comparison can discard an entire subtree.</p>
      </section>
      <section>
        <h2>Shape determines cost</h2>
        <p>Search takes time proportional to the path length. Sorted insertion can produce a chain. Self-balancing trees maintain height bounds.</p>
      </section>
    </>
  );
}

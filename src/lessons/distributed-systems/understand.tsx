/** The technical explanation, kept apart from the model so it can be translated. */
export function Understand() {
  return (
    <>
      <section>
        <h2>A write policy</h2>
        <p>A majority of three replicas requires two acknowledgments. Slow replicas matter only if faster available replicas cannot form the quorum.</p>
      </section>
      <section>
        <h2>Limits of this experiment</h2>
        <p>This model has one coordinator, one write, and no competing versions. A write quorum alone is no guarantee of linearizability. Real designs also define read policies, version ordering, retry behavior, and failure handling.</p>
      </section>
    </>
  );
}

/** The technical explanation, kept apart from the model so it can be translated. */
export function Understand() {
  return (
    <>
      <section>
        <h2>Buckets and equality</h2>
        <p>A hash chooses a bucket. Different keys can choose the same bucket, so a lookup still tests key equality within the selected chain.</p>
      </section>
      <section>
        <h2>Capacity and distribution</h2>
        <p>Load factor is entries divided by buckets. A larger table can help, but poor distribution can still create long chains. The integer remainder is deliberately simple to make collisions easy to inspect.</p>
      </section>
    </>
  );
}

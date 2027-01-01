/** The technical explanation, kept apart from the model so it can be translated. */
export function Understand() {
  return (
    <>
      <section>
        <h2>Query, key, and value</h2>
        <p>A dot product measures compatibility between this position’s query and each key. Scaling by the square root of key dimension helps control score magnitude. The normalized scores weight value vectors.</p>
      </section>
      <section>
        <h2>From one head to a transformer</h2>
        <p>The experiment uses the same fixed vectors as queries, keys, and values. Real models learn distinct projections, use multiple heads, include positional information, and combine attention with feedforward layers and other operations.</p>
      </section>
      <a href="https://arxiv.org/abs/1706.03762">Attention Is All You Need ↗</a>
    </>
  );
}

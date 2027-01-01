/** The technical explanation, kept apart from the model so it can be translated. */
const diagram = `query ─┬─ · key(river) ─┐
       ├─ · key(bank) ──┤ softmax → weights
       └─ · key(water) ─┘      │
     weights × values, added → output`;

const code = `const keys = [[1, 0], [1, 1], [2, 0]];
const query = [1, 1];
const scores = keys.map(([a, b]) => (a * query[0] + b * query[1]) / Math.sqrt(2));
const total = scores.reduce((sum, s) => sum + Math.exp(s), 0);
console.log(scores.map((s) => (Math.exp(s) / total).toFixed(2)).join(" ")); // → 0.20 0.40 0.40`;

export function Understand() {
  return (
    <>
      <section>
        <h2>Each token looks at the others</h2>
        <p>Every token is a vector. To update one, attention compares its <strong>query</strong> with every token's <strong>key</strong> by a dot product, turns the scores into weights with <strong>softmax</strong>, and adds up the <strong>value</strong> vectors in those proportions.</p>
        <p>In symbols: softmax(QKᵀ / √d) V, where d is the key length. Dividing by √d keeps large vectors from pushing softmax to extremes.</p>
      </section>
      <figure>
        <pre role="img" aria-label="A query compared with three keys, turned into weights that mix the values">{diagram}</pre>
        <figcaption>One attention head for one position.</figcaption>
      </figure>
      <section>
        <h2>Order and the future</h2>
        <p>A <strong>causal mask</strong> stops a position from seeing later ones, which is what a model that predicts the next token needs.</p>
        <p>The 2017 paper that introduced the transformer built translation models on attention alone, without recurrence or convolution. It runs several heads side by side and adds position information, since attention by itself ignores order.</p>
      </section>
      <section>
        <h2>Attention weights for “bank”</h2>
        <pre tabIndex={0}><code>{code}</code></pre>
        <p>These are the numbers behind the matrix in Watch.</p>
      </section>
      <section>
        <h2>What this model leaves out</h2>
        <p>The vectors are chosen by hand and serve as queries, keys and values at once. Real models learn separate projections and stack many layers with feed-forward networks.</p>
      </section>
      <section>
        <h2>Sources</h2>
        <ul>
          <li><a href="https://arxiv.org/abs/1706.03762">Vaswani and others: Attention Is All You Need ↗</a></li>
        </ul>
      </section>
    </>
  );
}

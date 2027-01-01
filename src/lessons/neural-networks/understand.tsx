/** The technical explanation, kept apart from the model so it can be translated. */
const diagram = `x ──×w──┐
        ├─(−1)─ ReLU ─ A ─┐
y ──×1──┘                 A − B ─ sigmoid
x ──×−1─┬──────  ReLU ─ B ─┘
y ──×1──┘`;

const code = `const relu = (v) => Math.max(0, v);
const sigmoid = (v) => 1 / (1 + Math.exp(-v));
const predict = (x, y, w) => sigmoid(relu(x * w + y - 1) - relu(y - x));
console.log(predict(2, 1, 2).toFixed(3)); // → 0.982
console.log(predict(2, 1, -2).toFixed(3)); // → 0.500`;

export function Understand() {
  return (
    <>
      <section>
        <h2>Weigh, add, bend</h2>
        <p>A unit multiplies each input by a <strong>weight</strong>, adds the results and a <strong>bias</strong>, then applies an <strong>activation function</strong>. <strong>ReLU</strong> keeps positive values and turns negative ones into zero. The <strong>sigmoid</strong> squeezes any number into 0 to 1.</p>
        <p>With x = 2, y = 1 and w = 2: A = max(0, 4 + 1 − 1) = 4, B = max(0, 1 − 2) = 0, and the sigmoid of 4 is about 0.982.</p>
      </section>
      <figure>
        <pre role="img" aria-label="Two inputs feed two ReLU units whose difference passes through a sigmoid">{diagram}</pre>
        <figcaption>The network in this lesson.</figcaption>
      </figure>
      <section>
        <h2>Why the bend matters</h2>
        <p>Stacked linear layers collapse into one linear function. The nonlinearity is what lets depth describe more complicated shapes.</p>
        <p><strong>Training</strong> is what this lesson skips: measure the error on labelled examples with a loss, work out how each weight affected it, and move the weights a little. Here you move a weight by hand.</p>
      </section>
      <section>
        <h2>The whole network</h2>
        <pre tabIndex={0}><code>{code}</code></pre>
        <p>A negative weight silences unit A, and the output falls to one half.</p>
      </section>
      <section>
        <h2>What this model leaves out</h2>
        <p>Nothing is learned here, the weights were chosen by hand, and the output is a score rather than a measured probability.</p>
      </section>
      <section>
        <h2>Sources</h2>
        <ul>
          <li><a href="https://visionbook.mit.edu/neural_nets.html">Torralba, Isola and Freeman, Foundations of Computer Vision: neural nets ↗</a></li>
        </ul>
      </section>
    </>
  );
}

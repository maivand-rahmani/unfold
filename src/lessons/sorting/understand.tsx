/** The technical explanation, kept apart from the model so it can be translated. */
const diagram = `5 2 4 1 3   start
2 5 4 1 3   insert 2
2 4 5 1 3   insert 4
1 2 4 5 3   insert 1
1 2 3 4 5   insert 3`;

const code = `const values = [5, 2, 4, 1, 3];
let swaps = 0;
for (let end = 1; end < values.length; end++)
  for (let i = end; i > 0 && values[i - 1] > values[i]; i--, swaps++)
    [values[i - 1], values[i]] = [values[i], values[i - 1]];
console.log(values.join(" ")); // → 1 2 3 4 5
console.log(swaps); // → 7`;

export function Understand() {
  return (
    <>
      <section>
        <h2>Two ways to repair disorder</h2>
        <p><strong>Bubble sort</strong> sweeps across neighbours and swaps those out of order. After each pass the largest remaining value has reached the end, and a pass without swaps means it is done.</p>
        <p><strong>Insertion sort</strong> takes the next value and swaps it left until the value before it is not larger.</p>
      </section>
      <figure>
        <pre role="img" aria-label="Insertion sort on five values, one line per inserted value">{diagram}</pre>
        <figcaption>Insertion sort keeps a sorted front and grows it by one value at a time.</figcaption>
      </figure>
      <section>
        <h2>Counting the work</h2>
        <p>A pair in the wrong order is an <strong>inversion</strong>. Each adjacent swap removes exactly one, so both methods make as many swaps as the input has inversions. The starting line above has 7.</p>
        <p>For insertion sort on n distinct values: sorted input costs n − 1 comparisons and no swaps. Random input averages about n²/4 of each. Reversed input costs about n²/2. Ten times more data can mean a hundred times more work.</p>
        <p>Neither method swaps equal values, so equal items keep their original order. That property is called <strong>stability</strong>.</p>
      </section>
      <section>
        <h2>Insertion sort</h2>
        <pre tabIndex={0}><code>{code}</code></pre>
        <p>Change the input to a sorted one and the swap count drops to zero.</p>
      </section>
      <section>
        <h2>What this model leaves out</h2>
        <p>Five values hide how quickly quadratic work grows. Library sorts use faster methods, often switching to insertion sort for tiny pieces.</p>
      </section>
      <section>
        <h2>Sources</h2>
        <ul>
          <li><a href="https://algs4.cs.princeton.edu/21elementary/">Sedgewick and Wayne, Algorithms: elementary sorts ↗</a></li>
        </ul>
      </section>
    </>
  );
}

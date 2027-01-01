/** The technical explanation, kept apart from the model so it can be translated. */
const diagram = `    8                2
   / \\                \\
  4   12               4
 / \\                    \\
2   6                    6 …`;

const code = `function insert(node, key) {
  if (!node) return { key };
  const side = key < node.key ? "left" : "right";
  node[side] = insert(node[side], key);
  return node;
}
const height = (node) => node ? 1 + Math.max(height(node.left), height(node.right)) : 0;
console.log(height([8, 4, 12, 2, 6].reduce(insert, null))); // → 3
console.log(height([2, 4, 6, 8, 12].reduce(insert, null))); // → 5`;

export function Understand() {
  return (
    <>
      <section>
        <h2>A rule at every node</h2>
        <p>In a <strong>binary search tree</strong>, every key in the left subtree is smaller than the node and every key on the right is larger. So one comparison throws away a whole subtree.</p>
        <p>To find 6 on the left: 6 is less than 8, go left; more than 4, go right; found. Three nodes.</p>
      </section>
      <figure>
        <pre role="img" aria-label="A balanced tree of five keys beside a chain made by inserting in order">{diagram}</pre>
        <figcaption>The same kind of tree, from two insertion orders.</figcaption>
      </figure>
      <section>
        <h2>Shape is cost</h2>
        <p>A search walks one path from the root, so in the worst case it takes time proportional to the tree's <strong>height</strong>. Keys arriving in random order give searches of about 2 ln n comparisons on average, roughly 1.39 log₂ n. Keys arriving already sorted make a chain, and the search is a plain scan.</p>
        <p><strong>Balanced</strong> trees, such as red-black trees, rearrange nodes during insertion to keep the height logarithmic.</p>
      </section>
      <section>
        <h2>Same keys, two heights</h2>
        <pre tabIndex={0}><code>{code}</code></pre>
        <p>Try your own order in the two lists.</p>
      </section>
      <section>
        <h2>What this model leaves out</h2>
        <p>Keys here are unique numbers and nothing is deleted or rebalanced.</p>
      </section>
      <section>
        <h2>Sources</h2>
        <ul>
          <li><a href="https://algs4.cs.princeton.edu/32bst">Sedgewick and Wayne, Algorithms: binary search trees ↗</a></li>
        </ul>
      </section>
    </>
  );
}

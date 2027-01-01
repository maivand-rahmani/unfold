/** The technical explanation, kept apart from the model so it can be translated. */
const diagram = `key 7  → 7 mod 4 = 3
bucket 0: 4
bucket 1:
bucket 2:
bucket 3: 3 → 7 → 11`;

const code = `const place = (keys, size) => {
  const buckets = Array.from({ length: size }, () => []);
  for (const key of keys) buckets[key % size].push(key);
  return Math.max(...buckets.map((chain) => chain.length));
};
console.log(place([3, 7, 11, 4], 4)); // → 3
console.log(place([3, 7, 11, 4], 5)); // → 1`;

export function Understand() {
  return (
    <>
      <section>
        <h2>Compute where to look</h2>
        <p>A <strong>hash function</strong> turns a key into a number, and that number picks a <strong>bucket</strong>. Looking up a key means computing its bucket and checking only what is there. Here the hash is the remainder after dividing by the number of buckets.</p>
      </section>
      <figure>
        <pre role="img" aria-label="Four buckets where three keys collide in bucket 3">{diagram}</pre>
        <figcaption>Keys 3, 7, 11 and 4 in four buckets.</figcaption>
      </figure>
      <section>
        <h2>Collisions and load</h2>
        <p>Two keys in one bucket are a <strong>collision</strong>. With <strong>separate chaining</strong> each bucket keeps a list, and a lookup compares keys along it. (Another method, open addressing, looks for a different slot in the same array.)</p>
        <p>The <strong>load factor</strong> is entries divided by buckets: the average chain length. Lookups stay quick when it is small and the hash spreads keys evenly. That even spread is an assumption, and a bad hash or hostile keys can put everything in one chain.</p>
        <p>Tables therefore grow: they allocate more buckets and place every key again, because the remainder changes.</p>
      </section>
      <section>
        <h2>Longest chain, by table size</h2>
        <pre tabIndex={0}><code>{code}</code></pre>
        <p>One more bucket changes where every key lands.</p>
      </section>
      <section>
        <h2>What this model leaves out</h2>
        <p>Real tables use stronger hash functions, resize automatically and handle deletion. They do not keep keys in order, so they cannot answer range questions.</p>
      </section>
      <section>
        <h2>Sources</h2>
        <ul>
          <li><a href="https://algs4.cs.princeton.edu/34hash">Sedgewick and Wayne, Algorithms: hash tables ↗</a></li>
        </ul>
      </section>
    </>
  );
}

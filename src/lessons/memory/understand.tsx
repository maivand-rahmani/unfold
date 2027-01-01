/** The technical explanation, kept apart from the model so it can be translated. */
const diagram = `address
0x00 ┌──────┐
     │ heap │ grows as you ask
0x03 ├──────┤
     │ free │
0x09 ├──────┤
     │stack │ grows with calls
0x0b └──────┘`;

const code = `const bytes = new Uint8Array(new ArrayBuffer(4));
new Uint32Array(bytes.buffer)[0] = 258;
console.log(bytes.length); // → 4
console.log(bytes[0] + bytes[1] + bytes[2] + bytes[3]); // → 3`;

export function Understand() {
  return (
    <>
      <section>
        <h2>A row of numbered bytes</h2>
        <p>Memory is a long row of bytes, and each has a number, its <strong>address</strong>. A value wider than one byte takes several neighbouring addresses. A <strong>pointer</strong> is a value that is itself an address.</p>
      </section>
      <figure>
        <pre role="img" aria-label="Twelve bytes: heap at low addresses, free space, stack at high addresses">{diagram}</pre>
        <figcaption>The layout of this model. Real systems arrange memory in their own ways.</figcaption>
      </figure>
      <section>
        <h2>Two ways to get room</h2>
        <p>The <strong>stack</strong> is last in, first out. Entering a call reserves a frame on top and returning removes it, so finding room costs almost nothing.</p>
        <p>The <strong>heap</strong> serves requests whose size or lifetime the calls don't fix. An allocator has to find a free spot, mark it used and hand back a pointer. Reading through that pointer takes an extra hop.</p>
        <p>Example: a function that builds a list of a thousand names keeps the pointer in its frame and the names on the heap. The list can outlive the call.</p>
      </section>
      <section>
        <h2>One number, four addresses</h2>
        <pre tabIndex={0}><code>{code}</code></pre>
        <p>258 is 256 + 2, so of the four bytes one holds 2 and one holds 1, and the other two hold 0. Which comes first depends on the machine.</p>
      </section>
      <section>
        <h2>What this model leaves out</h2>
        <p>Real programs see virtual addresses that the system maps to physical memory. Allocators also keep bookkeeping, align values and can fragment. This picture shows only which bytes are occupied.</p>
      </section>
      <section>
        <h2>Sources</h2>
        <ul>
          <li><a href="https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html">The Rust Programming Language: the stack and the heap ↗</a></li>
        </ul>
      </section>
    </>
  );
}

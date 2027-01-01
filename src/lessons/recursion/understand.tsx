/** The technical explanation, kept apart from the model so it can be translated. */
const diagram = `factorial(3)
└ 3 × factorial(2)
      └ 2 × factorial(1)
            └ 1 × factorial(0)
                  └ 1`;

const code = `function factorial(n) {
  if (n === 0) return 1;
  return n * factorial(n - 1);
}
console.log(factorial(4)); // → 24`;

export function Understand() {
  return (
    <>
      <section>
        <h2>A problem defined by a smaller one</h2>
        <p>n! is n × (n − 1)!, and 0! is 1. The first rule is the <strong>recursive case</strong> and the second is the <strong>base case</strong>. A call must move toward the base case, or it never stops.</p>
      </section>
      <figure>
        <pre role="img" aria-label="factorial of 3 waiting on smaller calls down to factorial of 0">{diagram}</pre>
        <figcaption>Each line waits for the one below it.</figcaption>
      </figure>
      <section>
        <h2>Waiting costs memory</h2>
        <p>While factorial(2) runs, factorial(3) is paused, remembering that it still has to multiply by 3. These <strong>deferred operations</strong> pile up on the <strong>call stack</strong>, one frame per call, so factorial(n) needs memory that grows with n. Then the results return, last call first.</p>
        <p>A loop can compute the same value with a running total and one frame. Recursion earns its cost when the data is itself nested, such as folders within folders or a tree.</p>
      </section>
      <section>
        <h2>The whole function</h2>
        <pre tabIndex={0}><code>{code}</code></pre>
        <p>Call it with −1 and the base case is never reached: the runtime stops it with a stack overflow error.</p>
      </section>
      <section>
        <h2>What this model leaves out</h2>
        <p>Numbers in most languages lose precision or overflow long before large factorials. Some languages turn certain recursive calls into loops.</p>
      </section>
      <section>
        <h2>Sources</h2>
        <ul>
          <li><a href="https://sicp.sourceacademy.org/chapters/1.2.1.html">Abelson and Sussman, SICP 1.2.1: linear recursion and iteration ↗</a></li>
        </ul>
      </section>
    </>
  );
}

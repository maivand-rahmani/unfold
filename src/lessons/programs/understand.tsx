/** The technical explanation, kept apart from the model so it can be translated. */
const diagram = `source        3 * 5
   │ compile
instructions  PUSH 3 · PUSH 5 · MUL
   │ run
stack         [3] → [3,5] → [15]`;

const code = `const program = [["push", 10], ["push", 4], ["sub"]];
const stack = [];
for (const [op, value] of program) {
  if (op === "push") stack.push(value);
  else {
    const right = stack.pop();
    const left = stack.pop();
    stack.push(op === "sub" ? left - right : left + right);
  }
}
console.log(stack[0]); // → 6`;

export function Understand() {
  return (
    <>
      <section>
        <h2>A machine does not run your text</h2>
        <p>Source code is written for people. A <strong>compiler</strong> translates it into instructions. These can be native code for a processor, or <strong>bytecode</strong> for a virtual machine, which is itself a program. Some runtimes compile the busiest parts again while running.</p>
      </section>
      <figure>
        <pre role="img" aria-label="Source compiled to three instructions that run on a stack">{diagram}</pre>
        <figcaption>Text becomes instructions, and instructions change a stack.</figcaption>
      </figure>
      <section>
        <h2>Why a stack</h2>
        <p>A stack machine needs no register names. An operator pops its two operands and pushes one result, so any nested expression becomes a flat list: (2 + 3) * 4 is PUSH 2, PUSH 3, ADD, PUSH 4, MUL.</p>
        <p>Order matters for subtraction: the value popped first is the right-hand side.</p>
        <p>Real example: CPython 3.11 shows the body of <code>len(alist)</code> as LOAD_GLOBAL len, LOAD_FAST alist, PRECALL, CALL, RETURN_VALUE. Its documentation warns that bytecode can change between versions.</p>
      </section>
      <section>
        <h2>A virtual machine you can run</h2>
        <pre tabIndex={0}><code>{code}</code></pre>
        <p>Swap the two pops and the answer becomes −6.</p>
      </section>
      <section>
        <h2>What this model leaves out</h2>
        <p>There is no parser here, no variables, no calls and no jumps. Each of those adds instructions and state.</p>
      </section>
      <section>
        <h2>Sources</h2>
        <ul>
          <li><a href="https://docs.python.org/3.11/library/dis.html">Python documentation: dis, the bytecode disassembler ↗</a></li>
        </ul>
      </section>
    </>
  );
}

import { fullAdderRows } from "./script";
import { assembly, encode, programs } from "./sim/machine";
import { binary } from "./sim/logic";
import styles from "./lesson.module.css";

const Source = ({ href, children }: { href: string; children: string }) => (
  <a href={href} target="_blank" rel="noreferrer">
    {children}
  </a>
);

const checks = [
  {
    ask: "A program needs to add two numbers that are already in registers A and B. Does it touch memory?",
    answer: "Yes, once: the ADD instruction itself is fetched from memory. The two numbers are not.",
  },
  {
    ask: "On this machine, what happens if STORE writes over an instruction that has not run yet?",
    answer: "The processor fetches the new byte and obeys it. Instructions are just numbers in memory. Real systems usually protect program memory for this reason.",
  },
  {
    ask: "Why can the machine not add 200 and 100 correctly?",
    answer: "300 needs nine bits. Eight columns keep 44, and the ninth carry falls off the end. Real processors keep it in a flag that the program can test.",
  },
  {
    ask: "A chip's clock is raised until sums are sometimes wrong. Which sums fail first?",
    answer: "Those where the carry travels farthest, such as 255 + 1, because they take longest to settle.",
  },
  {
    ask: "Two programs read the same million numbers, one in order and one at random. Why is the first far faster?",
    answer: "Each miss brings a whole line of neighbours into the cache. In order, most reads then hit.",
  },
];

export function Understand() {
  const program = programs["5 + 3"].slice(0, 5);
  return (
    <article className={styles.article}>
      <h2>The whole machine in one paragraph</h2>
      <p>
        A processor repeats a cycle. It fetches the instruction at the address in the program counter, decodes it into control signals, and executes it by moving values between memory, registers and the arithmetic and logic unit. A jump is nothing more than a new value in the program counter. (<Source href="https://www.uvm.edu/~cbcafier/cs2210/content/02_basics_of_architecture/fetch_decode_execute.html">University of Vermont: the fetch, decode, execute cycle</Source>)
      </p>

      <h2>From code to bytes</h2>
      <p>
        A line such as <code>total = 5 + 3</code> is not something a processor can run. A compiler or interpreter turns it into instructions. For our teaching machine:
      </p>
      <div className={styles.scroll}>
        <table>
          <thead>
            <tr>
              <th scope="col">Box</th>
              <th scope="col">Bits</th>
              <th scope="col">Assembly</th>
            </tr>
          </thead>
          <tbody>
            {program.map((value, i) => (
              <tr key={i}>
                <td>{i}</td>
                <td>
                  <code>
                    {binary(value).slice(0, 4)} {binary(value).slice(4)}
                  </code>
                </td>
                <td>
                  <code>{assembly(value)}</code>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Assembly is the same instructions written for people. A real compiler would notice that 5 + 3 never changes and simply store 8; ours does not, so that there is something to watch.
      </p>
      <p>
        Real instruction sets do the same thing with more bits. In RISC-V, <code>add x3, x1, x2</code> is the 32-bit word <code>0000000 00010 00001 000 00011 0110011</code>: two source registers, a destination, and fields that say “add”. (<Source href="https://docs.riscv.org/reference/isa/v20260120/unpriv/rv-32-64g.html">RISC-V instruction set manual</Source>) Arm and x86 use different codes, so a program built for one does not run on the other without translation.
      </p>

      <h2>The adder as a table</h2>
      <p>
        One slice has three inputs, so eight cases describe it completely. The sum is 1 when an odd number of inputs are 1. The carry is 1 when at least two are.
      </p>
      <div className={styles.scroll}>
        <table>
          <thead>
            <tr>
              <th scope="col">A</th>
              <th scope="col">B</th>
              <th scope="col">Carry in</th>
              <th scope="col">Sum</th>
              <th scope="col">Carry out</th>
            </tr>
          </thead>
          <tbody>
            {fullAdderRows.map((w, i) => (
              <tr key={i}>
                <td>{w.a}</td>
                <td>{w.b}</td>
                <td>{w.c}</td>
                <td>{w.sum}</td>
                <td>{w.carry}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Because each carry waits for the one before it, the delay of this design grows in proportion to the number of bits. Processors use adders that work carries out ahead of time. (<Source href="https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/73f1ba6e2017f2567b9997a4858b514c_S2c7pAFdP84.pdf">MIT 6.004: ripple-carry delay</Source>)
      </p>

      <h2>Switches</h2>
      <p>
        The transistors in a processor are mostly MOSFETs, built in complementary pairs (CMOS). An n-type one conducts when its gate is high, a p-type one when its gate is low. In a NAND, two p-type switches sit side by side towards power and two n-type switches in a line towards ground, so exactly one side conducts for any input. (<Source href="https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/pages/c3/c3s1">MIT 6.004: CMOS gates</Source>) Real voltages take time to swing and are only read as 0 or 1 once they are close enough to either end.
      </p>

      <h2>Speed</h2>
      <p>
        A pipeline splits the work into stages with registers between them. The clock then only has to cover the slowest stage, so more instructions finish per second, although none finishes sooner. (<Source href="https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/pages/c7/c7s1">MIT 6.004: pipelining</Source>)
      </p>
      <p>
        A fast cache answers in about half a nanosecond and main memory in tens of nanoseconds. If one access takes 1 ns on a hit, 5% miss and a miss costs 50 ns more, the average is 1 + 0.05 × 50 = 3.5 ns. Programs benefit because they tend to reuse data soon, and to use data stored close together. (<Source href="https://www.cs.cornell.edu/courses/cs3410/2025fa/notes/caches.html">Cornell CS 3410: caches</Source>)
      </p>
      <p>
        Clock rates stopped climbing mainly because of power and heat, and designers turned to several cores. (<Source href="https://spectrum.ieee.org/why-cpu-frequency-stalled">IEEE Spectrum: why CPU frequency stalled</Source>) If a fraction <code>s</code> of a job must run in order, <code>n</code> cores speed it up by at most <code>1 / (s + (1 − s) / n)</code>. (<Source href="https://cs.cornell.edu/courses/cs3410/2025sp/notes/multicore.html">Cornell CS 3410: multicore</Source>)
      </p>

      <h2>Where this model is simpler than a real chip</h2>
      <ul>
        <li>Words here are 8 bits. Current general processors mostly work on 64.</li>
        <li>There are 16 boxes of memory and two data registers. Real machines have billions of bytes and dozens of registers.</li>
        <li>One instruction finishes before the next begins. Real cores overlap many, guess ahead, and may execute out of order while keeping the results as if in order.</li>
        <li>The control signals are named for clarity. Real control logic is far larger, and some complex instructions are broken into smaller internal ones.</li>
        <li>The pictures show arrangement, not layout: a real chip is not built as neat blocks you could see this way.</li>
        <li>STORE here writes straight to memory. Real stores usually land in a cache first.</li>
      </ul>

      <h2>Check yourself</h2>
      {checks.map((check) => (
        <details key={check.ask}>
          <summary>{check.ask}</summary>
          <p>{check.answer}</p>
        </details>
      ))}
      <p>
        Last one, with no answer here: write <code>{assembly(encode("JZERO", 9))}</code> into a program that counts down, and work out on paper what happens before you run it.
      </p>

      <h2>Going further</h2>
      <p>
        <Source href="https://www.nand2tetris.org/">Nand to Tetris</Source> has you build a computer from NAND gates upward. <Source href="https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/">MIT 6.004 Computation Structures</Source> is free and covers every level seen here in depth.
      </p>
    </article>
  );
}

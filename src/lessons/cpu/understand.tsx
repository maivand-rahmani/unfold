import Link from "next/link";
import { OPS } from "./model";
import styles from "./lesson.module.css";

const meaning: Record<(typeof OPS)[number], string> = {
  HALT: "Stop the clock.",
  LOAD: "Copy a byte from memory into the accumulator.",
  ADD: "Add a byte from memory to the accumulator.",
  SUB: "Subtract a byte from memory from the accumulator.",
  STORE: "Write the accumulator into memory.",
  JUMP: "Put a new address in the program counter.",
  JNZ: "Jump only if the accumulator is not zero.",
};

export function Understand() {
  return (
    <article className={styles.article}>
      <h2>A program is numbers</h2>
      <p>
        This machine keeps instructions and data in the same memory. Nothing
        marks a byte as one or the other. It is an instruction when the program
        counter points at it, and data when an instruction names its address.
        That is why a program can change itself, and why a jump into the wrong
        place runs nonsense.
      </p>
      <h2>The instruction set</h2>
      <table>
        <thead>
          <tr>
            <th>Top four bits</th>
            <th>Name</th>
            <th>What happens</th>
          </tr>
        </thead>
        <tbody>
          {OPS.map((op, code) => (
            <tr key={op}>
              <td>
                <code>{code.toString(2).padStart(4, "0")}</code>
              </td>
              <td>{op}</td>
              <td>{meaning[op]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>Decisions and loops</h2>
      <p>
        The program counter normally counts up. A jump overwrites it, and that
        one trick gives loops and choices. Multiplying here is nothing more than
        adding inside a loop.
      </p>
      <h2>What real processors do differently</h2>
      <p>
        This is a teaching machine, not a real chip. Real processors have many
        registers and much larger instruction sets. They overlap the stages of
        several instructions in a pipeline, guess which way a branch will go,
        run some instructions out of order, and keep nearby memory in caches.
        The results still look as if instructions ran one after another. One
        step on screen is not one clock cycle.
      </p>
      <p>
        <Link href="/search?q=Program+counter">
          Find the program counter in the collection
        </Link>
      </p>
      <h2>Further reading</h2>
      <ul>
        <li>
          <a href="https://riscv.org/technical/specifications/">
            RISC-V: the specification of a real, open instruction set ↗
          </a>
        </li>
        <li>
          <a href="https://www.nand2tetris.org/">
            Nand2Tetris: build a computer from logic gates ↗
          </a>
        </li>
      </ul>
    </article>
  );
}

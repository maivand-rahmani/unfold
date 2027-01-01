/** The technical explanation, kept apart from the model so it can be translated. */
export function Understand() {
  return (
    <>
      <section>
        <h2>One possible execution path</h2>
        <p>A compiler translates source into another representation. Bytecode is an instruction stream for a virtual machine. Other compilers emit native code, and some runtimes combine interpretation with just-in-time compilation.</p>
      </section>
      <section>
        <h2>An operand stack</h2>
        <p>A stack-based binary instruction consumes the top two operands and pushes one result. Operand order matters for subtraction and division.</p>
      </section>
    </>
  );
}

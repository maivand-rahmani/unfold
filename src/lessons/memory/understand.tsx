/** The technical explanation, kept apart from the model so it can be translated. */
export function Understand() {
  return (
    <>
      <section>
        <h2>Addresses and values</h2>
        <p>An address identifies a byte location. Multi-byte values occupy multiple adjacent locations. Real processes usually use virtual addresses mapped to physical memory.</p>
      </section>
      <section>
        <h2>Lifetime</h2>
        <p>A stack frame commonly follows a call’s lifetime. Heap allocations are released explicitly or by a runtime. This diagram models occupancy only and combines stack and heap into one tiny address space.</p>
      </section>
    </>
  );
}

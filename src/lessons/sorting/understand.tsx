/** The technical explanation, kept apart from the model so it can be translated. */
export function Understand() {
  return (
    <>
      <section>
        <h2>Bubble sort</h2>
        <p>Sweep across neighboring pairs. Each pass moves the largest remaining value to the right edge. An empty pass proves the input is sorted.</p>
      </section>
      <section>
        <h2>Insertion sort</h2>
        <p>Grow a sorted prefix. In this variant, insert the next value into the prefix by swapping left while it is smaller than its predecessor.</p>
      </section>
      <section>
        <h2>Costs</h2>
        <p>Both versions can take quadratic work on reverse-sorted input. They swap only strictly inverted pairs, preserving the original order of equal keys.</p>
      </section>
    </>
  );
}

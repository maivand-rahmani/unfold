/** The technical explanation, kept apart from the model so it can be translated. */
export function Understand() {
  return (
    <>
      <section>
        <h2>A smaller subproblem</h2>
        <p>For nonnegative integers, n! = n × (n−1)! when n is positive, and 0! = 1. Subtracting one on each call eventually reaches the base case.</p>
      </section>
      <section>
        <h2>Suspended calls</h2>
        <p>A call frame retains the value of n while the next call runs. Returning resumes the caller with a value. Even terminating recursion can exceed a real runtime’s stack limit for a large input.</p>
      </section>
    </>
  );
}

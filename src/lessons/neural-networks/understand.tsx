/** The technical explanation, kept apart from the model so it can be translated. */
export function Understand() {
  return (
    <>
      <section>
        <h2>Weights and activation</h2>
        <p>A layer forms weighted combinations of its input, then applies a function such as ReLU. Nonlinear activation lets stacked layers represent functions beyond a single linear combination.</p>
      </section>
      <section>
        <h2>Prediction and training</h2>
        <p>This experiment runs inference with hand-set weights. In training, a loss measures prediction error and an optimizer can update weights using derivatives. A sigmoid output here is a score; calibration would require evidence from labeled data.</p>
      </section>
    </>
  );
}

import {
  choices,
  numbers,
  scene,
  type Exhibition,
} from "../../shared/exhibition-model.ts";

export function predict(x: number, y: number, weight: number) {
  const hidden = [Math.max(0, x * weight + y - 1), Math.max(0, y - x)];
  const score = hidden[0] - hidden[1];
  return { hidden, score, probability: 1 / (1 + Math.exp(-score)) };
}

export const exhibit: Exhibition = {
  visual: "network",
  controls: [
    numbers("Input x", 2, [-1, 0, 1, 2]),
    numbers("Input y", 1, [-1, 0, 1, 2]),
    numbers("Weight on x", 2, [-2, 0, 1, 2]),
    choices("Label threshold", 0, ["0.50", "0.75"]),
  ],
  frames([x, y, weight, high]) {
    const result = predict(x, y, weight);
    const threshold = high ? 0.75 : 0.5;
    const label = result.probability >= threshold ? "Positive" : "Negative";
    return [
      scene(
        "Input features",
        "Two numeric features enter the network.",
        [
          ["Input x", x],
          ["Input y", y],
        ],
        [0, 1],
      ),
      scene(
        "Activate hidden units",
        "Each unit combines inputs using weights and a bias. ReLU clamps each negative pre-activation to zero.",
        [
          ["Unit A · ReLU(wx + y − 1)", result.hidden[0]],
          ["Unit B · ReLU(y − x)", result.hidden[1]],
        ],
        [0, 1],
      ),
      scene(
        "Predict",
        `Score = A − B. Sigmoid maps the score into (0, 1). Threshold: ${threshold.toFixed(2)}.`,
        [
          ["Score", result.score],
          ["Sigmoid output", result.probability.toFixed(3)],
          ["Label", label],
        ],
        [2],
      ),
    ];
  },
  notes: [
    [
      "Weights and activation",
      "A layer forms weighted combinations of its input, then applies a function such as ReLU. Nonlinear activation lets stacked layers represent functions beyond a single linear combination.",
    ],
    [
      "Prediction and training",
      "This experiment runs inference with hand-set weights. In training, a loss measures prediction error and an optimizer can update weights using derivatives. A sigmoid output here is a score; calibration would require evidence from labeled data.",
    ],
  ],
};

import {
  choices,
  scene,
  type Exhibition,
} from "../../shared/exhibition-model.ts";

const tokens = ["river", "bank", "water"];
const vectors = [
  [1, 0],
  [1, 1],
  [2, 0],
];

export function attention(query: number[], mask: boolean, position: number) {
  const scores = vectors.map((key, index) =>
    mask && index > position
      ? -Infinity
      : key.reduce(
          (sum, component, dimension) => sum + component * query[dimension],
          0,
        ) / Math.sqrt(query.length),
  );
  const maximum = Math.max(...scores);
  const exponentials = scores.map((score) => Math.exp(score - maximum));
  const sum = exponentials.reduce((total, value) => total + value, 0);
  const weights = exponentials.map((value) => value / sum);
  const output = query.map((_, dimension) =>
    weights.reduce(
      (total, weight, index) => total + weight * vectors[index][dimension],
      0,
    ),
  );
  return { scores, weights, output };
}

export const exhibit: Exhibition = {
  visual: "matrix",
  controls: [
    choices("Query token", 1, tokens),
    choices("Causal mask", 0, ["Off", "On"]),
  ],
  frames([position, mask]) {
    const result = attention(vectors[position], Boolean(mask), position);
    const display = (value: number) => value.toFixed(2);
    return [
      scene(
        "Embed the tokens",
        "Give each token a two-dimensional vector in this toy sequence.",
        tokens.map((token, index) => [token, vectors[index].join(", ")]),
        [position],
      ),
      scene(
        `Score from “${tokens[position]}”`,
        "Take scaled dot products with the keys. A causal mask removes later positions from consideration.",
        tokens.map((token, index) => [
          token,
          Number.isFinite(result.scores[index])
            ? display(result.scores[index])
            : "Masked",
        ]),
      ),
      scene(
        "Normalize the scores",
        "Softmax gives a distribution over permitted positions.",
        tokens.map((token, index) => [token, display(result.weights[index])]),
      ),
      scene(
        "Mix the value vectors",
        "Add the values weighted by their attention weights to obtain the output at this position.",
        [
          ["Output coordinate 1", display(result.output[0])],
          ["Output coordinate 2", display(result.output[1])],
        ],
        [0, 1],
      ),
    ];
  },
  notes: [
    [
      "Query, key, and value",
      "A dot product measures compatibility between this position’s query and each key. Scaling by the square root of key dimension helps control score magnitude. The normalized scores weight value vectors.",
    ],
    [
      "From one head to a transformer",
      "The experiment uses the same fixed vectors as queries, keys, and values. Real models learn distinct projections, use multiple heads, include positional information, and combine attention with feedforward layers and other operations.",
    ],
  ],
  source: ["Attention Is All You Need", "https://arxiv.org/abs/1706.03762"],
};

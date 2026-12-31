import {
  choices,
  numbers,
  scene,
  type Exhibition,
} from "../../shared/exhibition-model.ts";

export const exhibit: Exhibition = {
  visual: "stack",
  controls: [
    numbers("Left operand", 3, [2, 3, 8]),
    numbers("Right operand", 5, [1, 5, 9]),
    choices("Operation", 1, ["Add", "Multiply"]),
  ],
  frames([left, right, multiply]) {
    const operator = multiply ? "*" : "+";
    const instruction = multiply ? "MUL" : "ADD";
    const result = multiply ? left * right : left + right;
    return [
      scene(
        "Source",
        "The two integer literals are operands of a binary expression.",
        [["Expression", `${left} ${operator} ${right}`]],
        [0],
      ),
      scene(
        "Compile",
        "Emit two push instructions, followed by the operator.",
        [
          ["0", `PUSH ${left}`],
          ["1", `PUSH ${right}`],
          ["2", instruction],
        ],
      ),
      scene(
        "Push the left operand",
        "Put the first value on an empty operand stack.",
        [["Stack top", left]],
        [0],
      ),
      scene(
        "Push the right operand",
        "The runtime can pop the most recently pushed value first.",
        [
          ["Stack top", right],
          ["Below top", left],
        ],
        [0],
      ),
      scene(
        "Run the operator",
        `Pop both operands and push ${result}.`,
        [["Stack top", result]],
        [0],
      ),
    ];
  },
  notes: [
    [
      "One possible execution path",
      "A compiler translates source into another representation. Bytecode is an instruction stream for a virtual machine. Other compilers emit native code, and some runtimes combine interpretation with just-in-time compilation.",
    ],
    [
      "An operand stack",
      "A stack-based binary instruction consumes the top two operands and pushes one result. Operand order matters for subtraction and division.",
    ],
  ],
};

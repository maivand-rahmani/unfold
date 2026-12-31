import {
  numbers,
  scene,
  type Exhibition,
} from "../../shared/exhibition-model.ts";

export const exhibit: Exhibition = {
  visual: "matrix",
  controls: [
    numbers("Stack frame bytes", 3, [2, 3, 5]),
    numbers("Heap allocation bytes", 4, [2, 4, 6, 8]),
  ],
  frames([stack, heap]) {
    const capacity = 12;
    const fits = stack + heap <= capacity;
    const state = (s: number, h: number): [string, string][] =>
      Array.from({ length: capacity }, (_, address) => [
        `0x${address.toString(16).padStart(2, "0")}`,
        address < h ? "Heap" : address >= capacity - s ? "Stack" : "Free",
      ]);
    return [
      scene(
        "Addressable bytes",
        "Each cell has a distinct address. Begin with twelve unused bytes.",
        state(0, 0),
      ),
      scene(
        "Enter a call",
        `Reserve ${stack} bytes for a stack frame.`,
        state(stack, 0),
        Array.from({ length: stack }, (_, i) => capacity - 1 - i),
      ),
      scene(
        fits ? "Allocate on the heap" : "Allocation fails",
        fits
          ? `Reserve ${heap} bytes at the other end of the model.`
          : `Only ${capacity - stack} bytes remain available.`,
        state(stack, fits ? heap : 0),
        fits ? Array.from({ length: heap }, (_, i) => i) : [],
      ),
      scene(
        "Return from the call",
        "The stack frame is released. Any heap allocation still has its own lifetime.",
        state(0, fits ? heap : 0),
      ),
      scene(
        "Release the allocation",
        "All bytes in this allocator are available again.",
        state(0, 0),
      ),
    ];
  },
  notes: [
    [
      "Addresses and values",
      "An address identifies a byte location. Multi-byte values occupy multiple adjacent locations. Real processes usually use virtual addresses mapped to physical memory.",
    ],
    [
      "Lifetime",
      "A stack frame commonly follows a call’s lifetime. Heap allocations are released explicitly or by a runtime. This diagram models occupancy only and combines stack and heap into one tiny address space.",
    ],
  ],
};

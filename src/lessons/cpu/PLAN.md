# Inside a CPU — teaching plan

The question the whole lesson answers: **how does a piece of silicon turn instructions into computation?**
One running example, 5 + 3, is followed from what a person wants down to transistors and back.

## Who it is for
Someone who can read, add small numbers and use a phone. No programming, binary or electronics.

## After the lesson the learner can
1. Say what a CPU is for, what it takes in (instructions and data from memory) and what it gives out.
2. Turn `total = 5 + 3` into a few simple instructions and say where each number is at every step.
3. Name the job of registers, ALU, control unit, program counter and memory, and why each must exist.
4. Trace fetch, decode and execute for an instruction they have not seen.
5. Add two binary numbers by hand and explain how gates, made of transistors, do the same.
6. Explain why a clock cannot be arbitrarily fast, and what caches, pipelines and cores each fix.
7. Predict what a changed program or input will do, and write a short program of their own.

## Misconceptions to work against
| Belief | What the lesson shows instead |
| --- | --- |
| The CPU understands the program or the intent. | The learner obeys a list without knowing it is a sum. |
| The program lives inside the CPU. | It sits in memory beside the data and is fetched one instruction at a time. |
| Memory and registers are the same thing. | Registers are few, inside the core, and the only things the ALU can work on here. |
| The control unit does the arithmetic. | It only switches paths on; the ALU computes. |
| A computer stores "numbers" somewhere as digits. | Wires are high or low voltage; a number is a reading of several of them. |
| Addition is instant. | The carry has to travel, and the clock waits for it. |
| A faster clock is always available. | Sample too early and the answer is wrong; power limits the rest. |
| More cores make any program that many times faster. | The part that must run in order sets a ceiling. |
| A cache is just more memory. | It keeps copies near the core, and helps only when accesses repeat or sit close together. |

## Order, each chapter ending on the next question
1. **Be the machine** (hands, no terms). → How would a machine read such a list?
2. **The language**: lines become numbers in memory. → Who reads them?
3. **The core**: each part appears because a need appears. → How do they cooperate?
4. **One instruction's life**: fetch, decode, execute as switches being opened. → How does the ALU add?
5. **Bits to logic**: binary, full adder, carry. → What is a gate made of?
6. **Logic to transistors**: NAND from four switches. → How fast can this go?
7. **Rhythm**: the clock waits for the slowest path. → How are real chips fast anyway?
8. **The modern processor**: cache, pipeline, cores. → Can you put it all together?
9. **All together**: back up from transistor to intent, then new problems.

## What is shown how
- **Doing**: running the list by hand; stepping the machine; setting adder inputs; flipping transistor inputs; choosing a clock period.
- **Seeing in 3D**: containment (this block *is made of* those), travelling through scales, and the transistor, where the gate sits above the channel it controls.
- **Seeing flat**: binary columns, pipeline and cache tables, which read better as tables.
- **Text and code**: terms, assembly, encodings, how real processors differ.

## Checking understanding
Prediction questions inside Watch before each reveal; challenges in Explore that reuse the ideas on new programs and inputs, checked by running the simulation.

## Visual direction: a specimen in a dark hall
One object, never replaced: a board, a chip on it, and deeper levels inside the chip. Matte graphite and stone; light from one side. Colour always means the same thing: **amber = data, violet = instructions, cyan = control**. Labels are page text laid over the scene, never smaller than 13px, and only a few at a time. No particles, no decorative pulses: anything that moves is a value or a switch from the simulation. No sound.

## Architecture
- `sim/` is the single source of truth, deterministic and tested: the machine and its micro-steps; gates, the adder and NAND transistors (the machine's ADD runs on these gates); timing, pipeline, cache and cores.
- `script.ts` holds the narrative: beats with a camera shot, a level and a state index.
- `scene/` draws whatever state it is given. Watch and Explore share it, so Explore opens where Watch was.
- Without WebGL the same state is shown as text and tables.

## Teaching model versus real hardware
8-bit words, 16 bytes of memory, two data registers, one instruction at a time, one-byte instructions. Real processors: 32 or 64-bit words, many registers, billions of bytes of memory, pipelines, several levels of cache, branch prediction, out-of-order execution and several cores. Gate delays count equal steps; real delays differ per gate and wire. Latencies in the cache model are round numbers for scale.

## Sources
- Fetch, decode, execute: https://www.uvm.edu/~cbcafier/cs2210/content/02_basics_of_architecture/fetch_decode_execute.html
- CMOS and NAND: https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/pages/c3/c3s1
- Ripple-carry delay: https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/73f1ba6e2017f2567b9997a4858b514c_S2c7pAFdP84.pdf
- Pipelining: https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/pages/c7/c7s1
- Caches: https://www.cs.cornell.edu/courses/cs3410/2025fa/notes/caches.html
- Multicore and Amdahl: https://cs.cornell.edu/courses/cs3410/2025sp/notes/multicore.html
- Why clocks stopped rising: https://spectrum.ieee.org/why-cpu-frequency-stalled
- RISC-V ADD encoding: https://docs.riscv.org/reference/isa/v20260120/unpriv/rv-32-64g.html

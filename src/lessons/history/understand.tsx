/** The technical explanation, kept apart from the model so it can be translated. */
const diagram = `1804  cards control a loom
1837  design: store + mill
1948  program held in memory
1971  processor on one chip
2012  behaviour learned from data`;

const code = `const memory = [["add", 4], ["add", 5], ["stop"], null, 2, 3];
let total = 0;
for (let at = 0; memory[at][0] !== "stop"; at++) total += memory[memory[at][1]];
console.log(total); // → 5`;

export function Understand() {
  return (
    <>
      <section>
        <h2>Where do the instructions live?</h2>
        <p>A Jacquard loom reads its pattern from cards. Change the cards and it weaves something else, but it can only weave. Babbage's Analytical Engine design went further, separating a store that holds numbers from a mill that works on them.</p>
        <p>A <strong>stored-program computer</strong> keeps its instructions in the same writable memory as its data. The Manchester Baby, built to test a new kind of memory, ran its first program on 21 June 1948. From then on, giving the machine a new task meant writing new numbers into it.</p>
      </section>
      <figure>
        <pre role="img" aria-label="Five turning points in order">{diagram}</pre>
        <figcaption>Each line is a change in where the instructions come from or what they run on.</figcaption>
      </figure>
      <section>
        <h2>Smaller, then learned</h2>
        <p>Intel advertised the 4004 in 1971: a processor on one chip, with 2,250 transistors, doing up to 90,000 operations a second on four bits at a time.</p>
        <p>By 2012 the change was in the software. The network now called AlexNet was not given rules for recognising pictures. It was trained on about 1.3 million labelled images in 1,000 classes, using graphics processors to do the arithmetic.</p>
      </section>
      <section>
        <h2>A stored program in five lines</h2>
        <pre tabIndex={0}><code>{code}</code></pre>
        <p>The instructions and the numbers they add sit in one array. Overwrite an entry and the same loop does a different job.</p>
      </section>
      <section>
        <h2>What this model leaves out</h2>
        <p>Six artifacts are a sample, not a history. Many people in many countries worked in parallel, and a "first" usually depends on how the word is defined.</p>
      </section>
      <section>
        <h2>Sources</h2>
        <ul>
          <li><a href="https://www.computerhistory.org/timeline/1948/">Computer History Museum: 1948 ↗</a></li>
          <li><a href="https://www.computerhistory.org/timeline/1971/">Computer History Museum: 1971 ↗</a></li>
          <li><a href="https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html">Krizhevsky, Sutskever and Hinton: ImageNet classification with deep convolutional neural networks ↗</a></li>
          <li><a href="https://www.computerhistory.org/timeline/">Computer History Museum: timeline ↗</a></li>
        </ul>
      </section>
    </>
  );
}

import {
  numbers,
  scene,
  type Exhibition,
  type Frame,
} from "../../shared/lib/trace.ts";

export const exhibit: Exhibition = {
  visual: "timeline",
  controls: [
    numbers("Time quantum", 2, [1, 2, 3, 5]),
    numbers("Process B burst", 4, [2, 4, 7]),
  ],
  frames([quantum, burst]) {
    const queue = [
      { name: "A", remaining: 5 },
      { name: "B", remaining: burst },
      { name: "C", remaining: 3 },
    ];
    const timeline: [string, string][] = [];
    const frames: Frame[] = [
      scene(
        "All processes arrive",
        "The ready queue starts in arrival order. Only one process can run on this modeled core.",
        queue.map((job) => [`Process ${job.name}`, `${job.remaining} ticks`]),
      ),
    ];
    let time = 0;
    while (queue.length) {
      const job = queue.shift()!;
      const duration = Math.min(quantum, job.remaining);
      timeline.push([`${time}–${time + duration}`, job.name]);
      time += duration;
      job.remaining -= duration;
      if (job.remaining) queue.push(job);
      frames.push(
        scene(
          `Run process ${job.name}`,
          job.remaining
            ? `Run for ${duration} ticks, then requeue with ${job.remaining} left.`
            : `Run for ${duration} ticks and finish at time ${time}.`,
          [...timeline],
          [timeline.length - 1],
        ),
      );
    }
    return frames;
  },
};

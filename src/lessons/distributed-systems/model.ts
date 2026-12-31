import {
  choices,
  numbers,
  scene,
  type Exhibition,
  type Frame,
} from "../../shared/exhibition-model.ts";

export const exhibit: Exhibition = {
  visual: "network",
  controls: [
    numbers("Replica B latency", 45, [15, 45, 120]),
    choices("Replica availability", 0, [
      "All online",
      "C offline",
      "B and C offline",
    ]),
  ],
  frames([latency, outage]) {
    const times = [
      10,
      outage === 2 ? Infinity : latency,
      outage ? Infinity : 60,
    ];
    const events = [...new Set(times.filter(Number.isFinite))].sort(
      (a, b) => a - b,
    );
    const cells = (time: number): [string, string][] =>
      times.map((arrival, index) => [
        `Replica ${"ABC"[index]}`,
        !Number.isFinite(arrival)
          ? "Offline"
          : arrival <= time
            ? "Acknowledged"
            : "Pending",
      ]);
    const frames: Frame[] = [
      scene(
        "Send the write",
        "The coordinator sends the same write to three replicas and requires two acknowledgments.",
        cells(0),
      ),
    ];
    for (const time of events) {
      const confirmed = times.filter((arrival) => arrival <= time).length;
      frames.push(
        scene(
          `${time} ms · ${confirmed}/3 acknowledged`,
          confirmed === 2
            ? "A write quorum is available now."
            : confirmed > 2
              ? "All replicas have acknowledged."
              : "The coordinator is waiting for a second acknowledgment.",
          cells(time),
          times.flatMap((arrival, index) => (arrival <= time ? [index] : [])),
        ),
      );
    }
    if (outage === 2)
      frames.push(
        scene(
          "Quorum unavailable",
          "Only one replica can acknowledge, so the coordinator cannot confirm the write under this policy.",
          cells(events.at(-1) ?? 0),
          [0],
        ),
      );
    return frames;
  },
  notes: [
    [
      "A write policy",
      "A majority of three replicas requires two acknowledgments. Slow replicas matter only if faster available replicas cannot form the quorum.",
    ],
    [
      "Limits of this experiment",
      "This model has one coordinator, one write, and no competing versions. A write quorum alone is no guarantee of linearizability. Real designs also define read policies, version ordering, retry behavior, and failure handling.",
    ],
  ],
};

import { Art, count, mono } from "../../shared/visual/cover-art";

/** Round robin with a quantum of 2, unrolled tick by tick on three tracks. */
export function Cover() {
  const queue = [
    { track: 0, left: 5 },
    { track: 1, left: 4 },
    { track: 2, left: 3 },
  ];
  const slices: { track: number; start: number; length: number }[] = [];
  for (let time = 0; queue.length; ) {
    const job = queue.shift()!;
    const length = Math.min(2, job.left);
    slices.push({ track: job.track, start: time, length });
    time += length;
    job.left -= length;
    if (job.left) queue.push(job);
  }
  const colors = ["#1f4f4a", "#c9452b", "#d69a1e"];
  return (
    <Art ground="#e6ded0" viewBox="0 0 1200 380" fontFamily={mono}>
      {colors.map((color, track) => (
        <g key={color}>
          <text x="54" y={96 + track * 100} fontSize="34" fill={color}>
            {"ABC"[track]}
          </text>
          <path d={`M108 ${84 + track * 100}h1044`} stroke="#b5aa97" strokeDasharray="3 9" />
        </g>
      ))}
      {slices.map(({ track, start, length }) => (
        <rect
          key={start}
          x={108 + start * 87}
          y={46 + track * 100}
          width={length * 87 - 6}
          height="76"
          fill={colors[track]}
        />
      ))}
      {count(13).map((tick) => (
        <text key={tick} x={108 + tick * 87} y="358" textAnchor="middle" fontSize="18" fill="#6b6255">
          {tick}
        </text>
      ))}
    </Art>
  );
}

/** The drawing's own width / height, so it can be hung uncropped. */
export const proportion = 1200 / 380;

/** The lesson's landmark on the Atlas. */
export const glyph = (
    <>
      <circle r="32" />
      <path d="M0 0V-32A32 32 0 0 1 28 16Z" className="fill" />
      <path d="M0 0 28 16M0 0-28 16M0 0V-32" />
    </>
);

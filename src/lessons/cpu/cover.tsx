import { Art, count, mono } from "../../shared/visual/cover-art";

/** Fetch, decode, execute: one instruction going round, and the clock under it. */
export function Cover() {
  return (
    <Art ground="#0d1830" viewBox="0 0 600 600" fontFamily={mono}>
      <circle cx="300" cy="270" r="172" fill="none" stroke="#2b426f" strokeWidth="46" />
      <circle
        cx="300"
        cy="270"
        r="172"
        fill="none"
        stroke="#7fe3ff"
        strokeWidth="46"
        strokeDasharray="340 741"
        transform="rotate(-90 300 270)"
      />
      {[
        ["FETCH", 300, 98],
        ["DECODE", 449, 356],
        ["EXECUTE", 151, 356],
      ].map(([name, x, y], index) => (
        <g key={name} transform={`translate(${x} ${y})`}>
          <rect x="-66" y="-25" width="132" height="50" fill={index === 1 ? "#7fe3ff" : "#f1f5ff"} />
          <text y="7" textAnchor="middle" fontSize="20" fill="#0d1830">
            {name}
          </text>
        </g>
      ))}
      <text x="300" y="262" textAnchor="middle" fontSize="34" fill="#f1f5ff">
        ADD 3
      </text>
      <text x="300" y="302" textAnchor="middle" fontSize="19" fill="#7fe3ff">
        acc 4 → 7
      </text>
      <path
        d={`M30 545${count(9).map(() => "h30v-48h30v48").join("")}`}
        fill="none"
        stroke="#7fe3ff"
        strokeWidth="4"
      />
    </Art>
  );
}

/** The drawing's own width / height, so it can be hung uncropped. */
export const proportion = 1;

/** The lesson's landmark on the Atlas. */
export const glyph = (
    <>
      <rect x="-25" y="-25" width="50" height="50" rx="4" />
      <rect x="-11" y="-11" width="22" height="22" className="fill" />
      {[-14, 0, 14].map((v) => (
        <path key={v} d={`M${v} -25v-11M${v} 25v11M-25 ${v}h-11M25 ${v}h11`} />
      ))}
    </>
);

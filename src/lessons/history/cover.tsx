import { Art, count, mono } from "../../shared/visual/cover-art";

/** Six turning points in time, drawn as the thing that did the switching. */
export function Cover() {
  return (
    <Art ground="#d9c9a5" viewBox="0 0 1200 420" fontFamily={mono}>
      {/* punched card */}
      <path d="M60 110h150l24 24v170H60z" fill="#f4ecd8" />
      {count(40).map((i) => (
        <rect key={i} x={76 + (i % 8) * 18} y={142 + Math.floor(i / 8) * 30} width="8" height="18" fill={(i * 7) % 5 < 2 ? "#3a2a1c" : "#e0d3b5"} />
      ))}
      {/* gear */}
      <g transform="translate(345 207)" fill="none" stroke="#3a2a1c">
        <circle r="70" strokeWidth="24" strokeDasharray="13 11.5" />
        <circle r="54" strokeWidth="10" />
        <circle r="10" strokeWidth="8" />
      </g>
      {/* vacuum tube */}
      <g stroke="#3a2a1c" strokeWidth="6" fill="none">
        <path d="M505 270v-90a45 45 0 0 1 90 0v90zM525 270v40m25-40v40m25-40v40" />
        <path d="M528 240v-50l22-18 22 18v50" stroke="#b5492a" />
      </g>
      {/* transistor */}
      <g stroke="#3a2a1c" strokeWidth="8">
        <path d="M660 220a50 50 0 0 1 100 0v20H660z" fill="#3a2a1c" />
        <path d="M680 240v70m30-70v70m30-70v70" />
      </g>
      {/* microchip */}
      <path d={count(7).map((i) => `M825 ${158 + i * 17}h170`).join("")} stroke="#3a2a1c" strokeWidth="6" />
      <rect x="850" y="140" width="120" height="140" fill="#3a2a1c" />
      {/* network that learns */}
      <g stroke="#b5492a" strokeWidth="2">
        {count(3).flatMap((a) => count(3).map((b) => <path key={`${a}${b}`} d={`M1060 ${150 + a * 60}L1145 ${150 + b * 60}`} />))}
      </g>
      {count(6).map((i) => (
        <circle key={i} cx={i < 3 ? 1060 : 1145} cy={150 + (i % 3) * 60} r="14" fill="#b5492a" />
      ))}
      <path d="M60 352h1100" stroke="#3a2a1c" strokeWidth="3" />
      {["1804", "1837", "1940s", "1947", "1971", "2012"].map((year, i) => (
        <text key={year} x={147 + i * 191} y="388" textAnchor="middle" fontSize="23" fill="#3a2a1c">
          {year}
        </text>
      ))}
    </Art>
  );
}

/** The drawing's own width / height, so it can be hung uncropped. */
export const proportion = 1200 / 420;

/** The lesson's landmark on the Atlas. */
export const glyph = (
    <>
      <circle r="24" />
      <circle r="9" className="fill" />
      {count(8).map((i) => (
        <rect key={i} x="-5" y="-36" width="10" height="11" className="fill" transform={`rotate(${i * 45})`} />
      ))}
    </>
);

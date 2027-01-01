import { Art, mono } from "../../shared/visual/cover-art";

/** One line of source becomes three instructions, then one value. */
export function Cover() {
  return (
    <Art ground="#e8602c" viewBox="0 0 400 520" fontFamily={mono}>
      <text x="200" y="128" textAnchor="middle" fontSize="92" fontFamily="var(--serif)" fill="#1d120c">
        3 + 5
      </text>
      <path d="M200 156v34m-12-13 12 13 12-13" fill="none" stroke="#1d120c" strokeWidth="3" />
      {["PUSH 3", "PUSH 5", "ADD"].map((line, index) => (
        <g key={line} transform={`translate(50 ${210 + index * 60})`}>
          <rect width="300" height="50" fill="#1d120c" />
          <text x="22" y="33" fontSize="23" fill="#ffd9bd">
            {line}
          </text>
        </g>
      ))}
      <path d="M200 394v30m-12-13 12 13 12-13" fill="none" stroke="#1d120c" strokeWidth="3" />
      <rect x="142" y="440" width="116" height="56" fill="#fff1e2" />
      <text x="200" y="480" textAnchor="middle" fontSize="36" fill="#1d120c">
        8
      </text>
    </Art>
  );
}

/** The drawing's own width / height, so it can be hung uncropped. */
export const proportion = 400 / 520;

/** The lesson's landmark on the Atlas. */
export const glyph = (
    <>
      <path d="M-30-34h28l12 12v26h-40z" />
      <path d="M-22-20h14M-22-10h22" />
      <path d="M-10 36h14V24h14V12h14" />
    </>
);

import { count, Art, mono } from "../../shared/visual/cover-art";

/** key mod 4: three keys land in one bucket and have to form a chain. */
export function Cover() {
  const chains = [[4], [], [], [3, 7, 11]];
  return (
    <Art ground="#2e2a78" viewBox="0 0 700 500" fontFamily={mono}>
      {chains.map((chain, bucket) => (
        <g key={bucket} transform={`translate(0 ${40 + bucket * 110})`}>
          <rect x="46" width="96" height="90" fill="none" stroke="#a8a4f0" strokeWidth="3" />
          <text x="94" y="58" textAnchor="middle" fontSize="34" fill="#a8a4f0">
            {bucket}
          </text>
          {chain.map((key, index) => (
            <g key={key} transform={`translate(${210 + index * 160} 0)`}>
              <path d="M-68 45h60m-14 -11 14 11-14 11" fill="none" stroke="#ff9d6b" strokeWidth="4" />
              <rect width="92" height="90" rx="45" fill={index ? "#ff9d6b" : "#f4efff"} />
              <text x="46" y="57" textAnchor="middle" fontSize="33" fill="#211d5c">
                {key}
              </text>
            </g>
          ))}
        </g>
      ))}
    </Art>
  );
}

/** The drawing's own width / height, so it can be hung uncropped. */
export const proportion = 700 / 500;

/** The lesson's landmark on the Atlas. */
export const glyph = (
    <>
      {count(3).map((i) => (
        <rect key={i} x="-36" y={-30 + i * 22} width="20" height="17" />
      ))}
      <path d="M-16-22h14M-16 22h48" />
      <circle cx="6" cy="-22" r="8" className="fill" />
      <circle cx="6" cy="22" r="8" className="fill" />
      <circle cx="32" cy="22" r="8" className="fill" />
    </>
);

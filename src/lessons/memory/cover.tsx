import { Art, count, mono } from "../../shared/visual/cover-art";

/** A column of addresses: the stack grows down, the heap grows up. */
export function Cover() {
  return (
    <Art ground="#45285c" viewBox="0 0 360 600" fontFamily={mono}>
      {count(12).map((row) => {
        const heap = row >= 8;
        const stack = row < 3;
        return (
          <g key={row} transform={`translate(0 ${24 + row * 46})`}>
            <text x="78" y="27" textAnchor="end" fontSize="16" fill="#cbb2e0">
              0x{(11 - row).toString(16).padStart(2, "0")}
            </text>
            <rect
              x="94"
              width="190"
              height="40"
              fill={stack ? "#ffb35c" : heap ? "#f3c3ff" : "none"}
              stroke="#8a66a8"
            />
            {stack || heap ? (
              <text x="189" y="26" textAnchor="middle" fontSize="16" fill="#331b47">
                {stack ? "stack" : "heap"}
              </text>
            ) : null}
          </g>
        );
      })}
      <path
        d="M306 45v110m-10-16 10 16 10-16M306 555V410m-10 16 10-16 10 16"
        fill="none"
        stroke="#fff3e2"
        strokeWidth="3"
      />
      <path d="M94 462C40 462 40 90 90 90" fill="none" stroke="#ffb35c" strokeWidth="3" />
      <circle cx="94" cy="462" r="7" fill="#ffb35c" />
      <path d="m80 80 14 10-14 10z" fill="#ffb35c" />
    </Art>
  );
}

/** The drawing's own width / height, so it can be hung uncropped. */
export const proportion = 360 / 600;

/** The lesson's landmark on the Atlas. */
export const glyph = (
    <>
      {count(4).map((i) => (
        <rect key={i} x="-26" y={-36 + i * 19} width="52" height="15" className={i === 1 ? "fill" : undefined} />
      ))}
    </>
);

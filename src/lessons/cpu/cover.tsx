import { Art, count, mono } from "../../shared/visual/cover-art";

/** Four depths of one machine, each inside the last, and the sum they compute. */
export function Cover() {
  return (
    <Art ground="#0d0e12" viewBox="0 0 600 600" fontFamily={mono}>
      {[
        [40, 520, "#3a3e4a"],
        [120, 360, "#5ee0d6"],
        [190, 220, "#b79cff"],
        [250, 100, "#ffb547"],
      ].map(([at, side, color]) => (
        <rect key={at} x={at} y={at} width={side} height={side} fill="none" stroke={String(color)} strokeWidth="6" />
      ))}
      <text x="300" y="312" textAnchor="middle" fontSize="34" fill="#ffb547">
        5+3
      </text>
      {[...count(12)].map((i) => (
        <rect key={i} x={58 + i * 43} y="566" width="18" height="22" fill="#c8a45a" />
      ))}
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

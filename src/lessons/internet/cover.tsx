import { Art, mono } from "../../shared/visual/cover-art";

/** A request wrapped in its layers, crossing the hops to a server. */
export function Cover() {
  const layers = [
    ["LINK", "#f2efe4", 230],
    ["IP", "#8fd0cf", 180],
    ["TCP", "#f4bd4f", 130],
    ["HTTP", "#d85a36", 80],
  ] as const;
  return (
    <Art ground="#0f4a57" viewBox="0 0 800 500" fontFamily={mono}>
      <path
        d="M70 410C170 250 250 470 390 370S620 250 730 110"
        fill="none"
        stroke="#8fd0cf"
        strokeWidth="4"
        strokeDasharray="4 10"
      />
      {[
        [70, 410],
        [228, 385],
        [390, 370],
        [590, 270],
        [730, 110],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="17" fill="#f2efe4" />
      ))}
      <g transform="translate(270 150)">
        {layers.map(([name, color, size]) => (
          <g key={name}>
            <rect x={-size} y={-size * 0.52} width={size * 2} height={size * 1.04} fill={color} />
            <text x={-size + 10} y={-size * 0.52 + 20} fontSize="16" fill="#10262b">
              {name}
            </text>
          </g>
        ))}
        <text y="14" textAnchor="middle" fontSize="28" fill="#fff6ec">
          GET /
        </text>
      </g>
    </Art>
  );
}

/** The drawing's own width / height, so it can be hung uncropped. */
export const proportion = 800 / 500;

/** The lesson's landmark on the Atlas. */
export const glyph = (
    <>
      <path d="M-14 36-7-10h14l7 46zM-10 12h20" />
      <circle cy="-19" r="8" className="fill" />
      <path d="M-18-32a22 22 0 0 0 0 26M18-32a22 22 0 0 1 0 26M-29-40a36 36 0 0 0 0 42M29-40a36 36 0 0 1 0 42" />
    </>
);

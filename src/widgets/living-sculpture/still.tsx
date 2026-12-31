import { MARKED, type Form } from "./model";

/** The composed still frame: shown before WebGL loads and when it cannot. */
export function Still({ form }: { form: Form }) {
  const at = (i: number) => {
    const [x, y] = form.positions[i];
    return [x * 100, -y * 100] as const;
  };
  const tile = form.id === "memory";
  return (
    <svg viewBox="-590 -410 1180 820" aria-hidden="true">
      <g stroke="#c9a488" strokeOpacity=".35" strokeWidth="1.5">
        {form.links.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={at(a)[0]}
            y1={at(a)[1]}
            x2={at(b)[0]}
            y2={at(b)[1]}
          />
        ))}
      </g>
      <polyline
        points={form.route.map((i) => at(i).join(",")).join(" ")}
        fill="none"
        stroke="#ff6a3d"
        strokeWidth="7"
      />
      {form.positions.map((_, i) => (
        <rect
          key={i}
          x={at(i)[0] - (tile ? 39 : 11)}
          y={at(i)[1] - (tile ? 32 : 11)}
          width={tile ? 78 : 22}
          height={tile ? 64 : 22}
          fill={i === MARKED ? "#ff6a3d" : "#bfae99"}
        />
      ))}
    </svg>
  );
}

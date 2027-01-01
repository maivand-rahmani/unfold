/** The parts of the map that never change: sea, land and terrain. */
import { memo } from "react";
import { WORLD, isles, territories } from "@/content/atlas";
import { coast } from "./geometry";
import styles from "./atlas.module.css";

const coasts = isles.map((isle) => ({
  ...isle,
  d: coast(isle),
  colors: territories.find((t) => t.name === isle.in)!,
}));

/** Each territory has its own geometry, repeated across its ground. */
const motifs: Record<string, { tile: number; d: string }> = {
  // Cog teeth and dials.
  Origins: { tile: 70, d: "M35 17a18 18 0 1 0 .1 0M35 8v9M35 53v9M8 35h9M53 35h9" },
  // Traces and pads, as on a circuit board.
  "The machine": { tile: 80, d: "M0 20h26l14 14h40M20 80V58l12-12h18M60 60h.1M26 20h.1M50 46h.1" },
  // Branching.
  Structures: { tile: 76, d: "M38 12 18 40M38 12 58 40M18 40 8 62M18 40 28 62M58 40 48 62M58 40 68 62" },
  // Signals spreading.
  "Across the distance": { tile: 72, d: "M12 60a24 24 0 0 1 24-24M12 46a38 38 0 0 1 38-38M12 60h.1M44 66a24 24 0 0 1 24-24" },
  // Connected neurons.
  Intelligence: { tile: 90, d: "M14 18 48 44 80 20M48 44 30 76M48 44 76 70M14 18h.1M80 20h.1M48 44h.1M30 76h.1M76 70h.1" },
};
const idFor = (name: string) => `motif-${name.replaceAll(" ", "-")}`;

const around = (x: number, y: number, scale: number) =>
  `translate(${x} ${y}) scale(${scale}) translate(${-x} ${-y})`;

export const Land = memo(function Land() {
  return (
    <>
      <defs>
        {territories.map((t) => (
          <pattern key={t.name} id={idFor(t.name)} width={motifs[t.name].tile} height={motifs[t.name].tile} patternUnits="userSpaceOnUse">
            <path d={motifs[t.name].d} fill="none" stroke={t.ink} strokeOpacity="0.2" strokeWidth="4" strokeLinecap="round" />
          </pattern>
        ))}
      </defs>
      {/* Soundings: wider, fainter bands of shallow water around every coast. */}
      {[130, 84, 44].map((width) => (
        <g key={width} className={styles.shallows} strokeWidth={width}>
          {coasts.map((c) => (
            <path key={c.seed} d={c.d} />
          ))}
        </g>
      ))}
      {coasts.map((c) => (
        <g key={c.seed}>
          <path d={c.d} transform="translate(10 16)" fill="#021c24" opacity="0.45" />
          <path d={c.d} fill={c.colors.tint} stroke="#fff6df" strokeWidth="5" />
          <path d={c.d} fill={`url(#${idFor(c.in)})`} />
          {/* Contour lines give each land some height. */}
          {[0.82, 0.62, 0.42, 0.22].map((scale) => (
            <path
              key={scale}
              d={c.d}
              transform={around(c.x, c.y, scale)}
              fill="#fff8e8"
              fillOpacity="0.1"
              stroke={c.colors.ink}
              strokeOpacity="0.2"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>
      ))}
    </>
  );
});

export const Sea = memo(function Sea() {
  const lines = (step: number, length: number) =>
    Array.from({ length: Math.floor(length / step) + 1 }, (_, i) => i * step);
  return (
    <g className={styles.graticule}>
      {lines(200, WORLD.width).map((x) => (
        <path key={`x${x}`} d={`M${x} -800V${WORLD.height + 800}`} />
      ))}
      {lines(200, WORLD.height).map((y) => (
        <path key={`y${y}`} d={`M-800 ${y}H${WORLD.width + 800}`} />
      ))}
      <g transform="translate(2140 260)" className={styles.rose}>
        <circle r="118" />
        <circle r="86" />
        <path d="M0-150 22-22 150 0 22 22 0 150-22 22-150 0-22-22Z" />
        <path d="M0-150 0 0-22-22ZM150 0 0 0 22-22ZM0 150 0 0 22 22ZM-150 0 0 0-22 22Z" className={styles.roseDark} />
        <text y="-166">N</text>
      </g>
      <text className={styles.seaName} x="880" y="150">
        The Sea of Open Questions
      </text>
    </g>
  );
});

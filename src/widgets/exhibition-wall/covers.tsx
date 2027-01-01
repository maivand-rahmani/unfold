/**
 * One original cover per lesson. Each is drawn from the thing the lesson
 * teaches, with its own palette and composition: nothing is shared between
 * them but the frame on the wall.
 */
import type { ReactNode, SVGProps } from "react";
import { attention } from "@/lessons/transformer/model";

const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";
const count = (length: number) => Array.from({ length }, (_, index) => index);

function Art({
  ground,
  children,
  ...props
}: SVGProps<SVGSVGElement> & { ground: string; children: ReactNode }) {
  return (
    <svg aria-hidden="true" preserveAspectRatio="xMidYMid slice" {...props}>
      <rect width="100%" height="100%" fill={ground} />
      {children}
    </svg>
  );
}

/** A B+ tree: keys lead down to linked leaf pages, and one path is lit. */
function DatabaseIndexing() {
  const page = (x: number, y: number, keys: number[], lit: number) => (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
      {keys.map((key, index) => (
        <g key={key} transform={`translate(${index * 34} 0)`}>
          <rect
            width="34"
            height="44"
            fill={index === lit ? "#ffd25a" : "#f4ead8"}
            stroke="#173a34"
            strokeWidth="2"
          />
          <text x="17" y="28" textAnchor="middle" fontSize="15" fill="#14211e">
            {key}
          </text>
        </g>
      ))}
    </g>
  );
  return (
    <Art ground="#173a34" viewBox="0 0 800 560" fontFamily={mono}>
      <g fill="none" stroke="#5f8b7d" strokeWidth="2">
        <path d="M383 124 162 228M417 124 638 228" />
        <path d="M145 272 85 388M179 272 249 388M621 272 551 388M655 272 715 388" />
      </g>
      <path
        d="M417 124 638 228M621 272 551 388"
        fill="none"
        stroke="#ffd25a"
        strokeWidth="7"
      />
      {page(383, 80, [40], 0)}
      {page(145, 228, [21], -1)}
      {page(621, 228, [55], 0)}
      {page(34, 388, [8, 12, 15], -1)}
      {page(198, 388, [21, 27, 33], -1)}
      {page(500, 388, [44, 47, 52], 1)}
      {page(664, 388, [55, 58, 61], -1)}
      <path
        d="M136 410h62M300 410h200M602 410h62"
        stroke="#f4ead8"
        strokeWidth="2"
        strokeDasharray="3 5"
      />
      {count(44).map((index) => (
        <rect
          key={index}
          x={36 + index * 16.6}
          y="478"
          width="11"
          height="42"
          fill={index === 31 ? "#ffd25a" : "#4c7568"}
        />
      ))}
      <path d="M551 432v40" stroke="#ffd25a" strokeWidth="3" />
    </Art>
  );
}

/** Every row is one pass of bubble sort, so the order settles downwards. */
function Sorting() {
  const values = [9, 4, 12, 1, 7, 14, 3, 11, 6, 2, 13, 8, 5, 10];
  const rows = [[...values]];
  for (let end = values.length - 1; end > 0; end--) {
    for (let i = 0; i < end; i++)
      if (values[i] > values[i + 1])
        [values[i], values[i + 1]] = [values[i + 1], values[i]];
    rows.push([...values]);
  }
  return (
    <Art ground="#f2e3c6" viewBox="0 0 700 500">
      {rows.map((row, y) =>
        row.map((value, x) => (
          <rect
            key={`${x}-${y}`}
            x={x * 50 + 2}
            y={y * 35.7 + 2}
            width="46"
            height="31.7"
            fill={`hsl(${8 + value * 2.4} 68% ${80 - value * 4.3}%)`}
          />
        )),
      )}
    </Art>
  );
}

/** factorial(4) calling itself: each frame waits inside the one before. */
function Recursion() {
  return (
    <Art ground="#e9c7cf" viewBox="0 0 400 500" fontFamily={mono}>
      {[4, 3, 2, 1, 0].map((n, depth) => (
        <g key={n}>
          <rect
            x={22 + depth * 36}
            y={22 + depth * 62}
            width={356 - depth * 72}
            height={456 - depth * 86}
            fill={depth % 2 ? "#e9c7cf" : "#6d2540"}
          />
          <text
            x={200}
            y={58 + depth * 62}
            textAnchor="middle"
            fontSize="19"
            fill={depth % 2 ? "#6d2540" : "#fbe9ec"}
          >
            f({n})
          </text>
        </g>
      ))}
    </Art>
  );
}

/** The same five keys in two insertion orders: a bush and a stick. */
function Trees() {
  const bushy = [
    [130, 110, 8],
    [70, 230, 4],
    [190, 230, 12],
    [40, 350, 2],
    [100, 350, 6],
  ];
  const stick = [2, 4, 6, 8, 12].map((key, i) => [300 + i * 44, 80 + i * 90, key]);
  return (
    <Art ground="#dfe6c8" viewBox="0 0 520 520" fontFamily={mono}>
      <path
        d="M130 110 70 230 40 350M130 110l60 120M70 230l30 120"
        fill="none"
        stroke="#24482c"
        strokeWidth="5"
      />
      <path
        d={`M${stick.map(([x, y]) => `${x} ${y}`).join("L")}`}
        fill="none"
        stroke="#c4502c"
        strokeWidth="5"
      />
      {[...bushy, ...stick].map(([x, y, key], index) => (
        <g key={index}>
          <circle cx={x} cy={y} r="25" fill={index < 5 ? "#24482c" : "#c4502c"} />
          <text x={x} y={y + 7} textAnchor="middle" fontSize="20" fill="#f6f3e4">
            {key}
          </text>
        </g>
      ))}
      <path d="M25 470h465" stroke="#24482c" strokeDasharray="2 7" />
      <text x="40" y="500" fontSize="17" fill="#24482c">
        same keys, different shape
      </text>
    </Art>
  );
}

/** key mod 4: three keys land in one bucket and have to form a chain. */
function HashTables() {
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

/** Fetch, decode, execute: one instruction going round, and the clock under it. */
function Cpu() {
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

/** A column of addresses: the stack grows down, the heap grows up. */
function Memory() {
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

/** One line of source becomes three instructions, then one value. */
function Programs() {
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

/** Round robin with a quantum of 2, unrolled tick by tick on three tracks. */
function OperatingSystems() {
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

/** A request wrapped in its layers, crossing the hops to a server. */
function Internet() {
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

/** Two branches leave one commit and meet again in a merge. */
function Git() {
  return (
    <Art ground="#f1ece2" viewBox="0 0 400 600" fontFamily={mono}>
      <g fill="none" strokeWidth="14">
        <path d="M130 555V75" stroke="#1d1a17" />
        <path d="M130 455C130 390 280 405 280 335V235C280 170 130 185 130 130" stroke="#d2452b" />
      </g>
      {[
        [130, 535, "a1f"],
        [130, 455, "9c2"],
        [280, 335, "d07"],
        [280, 240, "e5b"],
        [130, 280, "4aa"],
        [130, 130, "merge"],
      ].map(([x, y, name]) => (
        <g key={name}>
          <circle
            cx={x}
            cy={y}
            r={name === "merge" ? 30 : 22}
            fill="#f1ece2"
            stroke={x === 280 ? "#d2452b" : "#1d1a17"}
            strokeWidth="9"
          />
          <text x={x === 280 ? 322 : 82} y={Number(y) + 6} textAnchor={x === 280 ? "start" : "end"} fontSize="18" fill="#1d1a17">
            {name}
          </text>
        </g>
      ))}
    </Art>
  );
}

/** A write reaches two of three replicas: enough for a quorum of two. */
function DistributedSystems() {
  return (
    <Art ground="#101c19" viewBox="0 0 600 500" fontFamily={mono}>
      {[70, 140, 210, 280].map((radius) => (
        <circle key={radius} cx="120" cy="250" r={radius} fill="none" stroke="#2f5247" />
      ))}
      <path d="M120 250 410 80M120 250h350" stroke="#9ff0c4" strokeWidth="5" />
      <path d="M120 250 410 420" stroke="#8a7a6c" strokeWidth="4" strokeDasharray="8 12" />
      <circle cx="120" cy="250" r="30" fill="#fff4df" />
      {[
        [410, 80, "A", true],
        [470, 250, "B", true],
        [410, 420, "C", false],
      ].map(([x, y, name, up]) => (
        <g key={String(name)} transform={`translate(${x} ${y})`}>
          <rect x="-40" y="-40" width="80" height="80" fill={up ? "#9ff0c4" : "#101c19"} stroke={up ? "#9ff0c4" : "#8a7a6c"} strokeWidth="4" />
          <text y="12" textAnchor="middle" fontSize="34" fill={up ? "#101c19" : "#8a7a6c"}>
            {name}
          </text>
        </g>
      ))}
      <text x="30" y="468" fontSize="22" fill="#9ff0c4">
        2 of 3 answered
      </text>
    </Art>
  );
}

/** Six turning points in time, drawn as the thing that did the switching. */
function History() {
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

/** A two-input network: line weight is the strength of each connection. */
function NeuralNetworks() {
  const edges = [
    [90, 140, 270, 140, 14, "#ffe0d0"],
    [90, 360, 270, 140, 7, "#ffe0d0"],
    [90, 140, 270, 360, 7, "#35101f"],
    [90, 360, 270, 360, 7, "#ffe0d0"],
    [270, 140, 420, 250, 7, "#ffe0d0"],
    [270, 360, 420, 250, 7, "#35101f"],
  ] as const;
  return (
    <Art ground="#b23a68" viewBox="0 0 500 500">
      {edges.map(([x1, y1, x2, y2, width, color], i) => (
        <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} stroke={color} strokeWidth={width} />
      ))}
      {[
        [90, 140, 34],
        [90, 360, 34],
        [270, 140, 46],
        [270, 360, 46],
        [420, 250, 54],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={i === 4 ? "#ffd25a" : "#fff4ec"} />
      ))}
    </Art>
  );
}

/** The lesson's own attention weights for "river bank water". */
function Transformer() {
  const vectors = [
    [1, 0],
    [1, 1],
    [2, 0],
  ];
  const tokens = ["river", "bank", "water"];
  const rows = vectors.map((query, position) => attention(query, false, position).weights);
  return (
    <Art ground="#171238" viewBox="0 0 600 600" fontFamily={mono}>
      {tokens.map((token, i) => (
        <g key={token} fontSize="23" fill="#d9d3ff">
          <text x="118" y={208 + i * 140} textAnchor="end">
            {token}
          </text>
          <text x={210 + i * 140} y="108" textAnchor="middle">
            {token}
          </text>
        </g>
      ))}
      {rows.map((weights, row) =>
        weights.map((weight, column) => (
          <g key={`${row}${column}`} transform={`translate(${144 + column * 140} ${134 + row * 140})`}>
            <rect width="132" height="132" fill="#8f7bff" opacity={0.12 + weight * 1.1} />
            <text x="66" y="74" textAnchor="middle" fontSize="23" fill="#fff">
              {weight.toFixed(2)}
            </text>
          </g>
        )),
      )}
    </Art>
  );
}

export const covers: Record<string, () => ReactNode> = {
  "database-indexing": DatabaseIndexing,
  sorting: Sorting,
  recursion: Recursion,
  trees: Trees,
  "hash-tables": HashTables,
  cpu: Cpu,
  memory: Memory,
  programs: Programs,
  "operating-systems": OperatingSystems,
  internet: Internet,
  git: Git,
  "distributed-systems": DistributedSystems,
  history: History,
  "neural-networks": NeuralNetworks,
  transformer: Transformer,
};

/** Each drawing's own proportions (width / height), so it can be hung uncropped. */
export const proportions: Record<string, number> = {
  "database-indexing": 800 / 560,
  sorting: 700 / 500,
  recursion: 400 / 500,
  trees: 1,
  "hash-tables": 700 / 500,
  cpu: 1,
  memory: 360 / 600,
  programs: 400 / 520,
  "operating-systems": 1200 / 380,
  internet: 800 / 500,
  git: 400 / 600,
  "distributed-systems": 600 / 500,
  history: 1200 / 420,
  "neural-networks": 1,
  transformer: 1,
};

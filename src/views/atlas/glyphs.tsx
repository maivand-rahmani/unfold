/** One landmark per exhibition, drawn from what it teaches. */
import type { ReactNode } from "react";

const n = (length: number) => Array.from({ length }, (_, i) => i);

export const glyphs: Record<string, ReactNode> = {
  history: (
    <>
      <circle r="24" />
      <circle r="9" className="fill" />
      {n(8).map((i) => (
        <rect key={i} x="-5" y="-36" width="10" height="11" className="fill" transform={`rotate(${i * 45})`} />
      ))}
    </>
  ),
  cpu: (
    <>
      <rect x="-25" y="-25" width="50" height="50" rx="4" />
      <rect x="-11" y="-11" width="22" height="22" className="fill" />
      {[-14, 0, 14].map((v) => (
        <path key={v} d={`M${v} -25v-11M${v} 25v11M-25 ${v}h-11M25 ${v}h11`} />
      ))}
    </>
  ),
  memory: (
    <>
      {n(4).map((i) => (
        <rect key={i} x="-26" y={-36 + i * 19} width="52" height="15" className={i === 1 ? "fill" : undefined} />
      ))}
    </>
  ),
  programs: (
    <>
      <path d="M-30-34h28l12 12v26h-40z" />
      <path d="M-22-20h14M-22-10h22" />
      <path d="M-10 36h14V24h14V12h14" />
    </>
  ),
  "operating-systems": (
    <>
      <circle r="32" />
      <path d="M0 0V-32A32 32 0 0 1 28 16Z" className="fill" />
      <path d="M0 0 28 16M0 0-28 16M0 0V-32" />
    </>
  ),
  recursion: (
    <>
      <rect x="-34" y="-34" width="68" height="68" />
      <rect x="-23" y="-23" width="46" height="46" />
      <rect x="-12" y="-12" width="24" height="24" />
      <rect x="-4" y="-4" width="8" height="8" className="fill" />
    </>
  ),
  sorting: (
    <>
      {n(5).map((i) => (
        <rect key={i} x={-34 + i * 15} y={22 - (i + 1) * 12} width="9" height={(i + 1) * 12} className="fill" />
      ))}
      <path d="M-38 24h76" />
    </>
  ),
  trees: (
    <>
      <path d="M0-28-20 0M0-28 20 0M-20 0-31 28M-20 0-9 28M20 0 9 28M20 0 31 28" />
      {[[0, -28], [-20, 0], [20, 0], [-31, 28], [-9, 28], [9, 28], [31, 28]].map(([x, y]) => (
        <circle key={`${x},${y}`} cx={x} cy={y} r="7" className="fill" />
      ))}
    </>
  ),
  "hash-tables": (
    <>
      {n(3).map((i) => (
        <rect key={i} x="-36" y={-30 + i * 22} width="20" height="17" />
      ))}
      <path d="M-16-22h14M-16 22h48" />
      <circle cx="6" cy="-22" r="8" className="fill" />
      <circle cx="6" cy="22" r="8" className="fill" />
      <circle cx="32" cy="22" r="8" className="fill" />
    </>
  ),
  "database-indexing": (
    <>
      <ellipse cy="-24" rx="30" ry="11" className="fill" />
      <path d="M-30-24v46c0 6 13 11 30 11s30-5 30-11v-46M-30-1c0 6 13 11 30 11s30-5 30-11" />
    </>
  ),
  internet: (
    <>
      <path d="M-14 36-7-10h14l7 46zM-10 12h20" />
      <circle cy="-19" r="8" className="fill" />
      <path d="M-18-32a22 22 0 0 0 0 26M18-32a22 22 0 0 1 0 26M-29-40a36 36 0 0 0 0 42M29-40a36 36 0 0 1 0 42" />
    </>
  ),
  git: (
    <>
      <path d="M-12 34V-34M-12 14C-12 0 18 6 18-8S-12-14-12-28" />
      {[[-12, 30], [-12, 10], [18, -8], [-12, -30]].map(([x, y]) => (
        <circle key={`${x},${y}`} cx={x} cy={y} r="8" className="fill" />
      ))}
    </>
  ),
  "distributed-systems": (
    <>
      <path d="M0-26-28 20h56z" strokeDasharray="5 5" />
      {[[0, -26], [-28, 20], [28, 20]].map(([x, y]) => (
        <rect key={x} x={x - 11} y={y - 13} width="22" height="26" className="fill" />
      ))}
    </>
  ),
  "neural-networks": (
    <>
      {[-24, 0, 24].flatMap((a) =>
        [-13, 13].map((b) => <path key={`${a},${b}`} d={`M-28 ${a}L6 ${b}L32 0`} />),
      )}
      {[-24, 0, 24].map((y) => (
        <circle key={y} cx="-28" cy={y} r="7" className="fill" />
      ))}
      <circle cx="6" cy="-13" r="7" className="fill" />
      <circle cx="6" cy="13" r="7" className="fill" />
      <circle cx="32" r="8" className="fill" />
    </>
  ),
  transformer: (
    <>
      {n(16).map((i) => (
        <rect
          key={i}
          x={-34 + (i % 4) * 18}
          y={-34 + Math.floor(i / 4) * 18}
          width="14"
          height="14"
          className={[0, 2, 5, 10, 11, 15].includes(i) ? "fill" : undefined}
        />
      ))}
    </>
  ),
};

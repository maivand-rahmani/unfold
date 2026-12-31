/** A wall of record pages, and the one root-to-leaf route that skips them. */
export default function Cover() {
  const leaves = [44, 124, 204, 284, 364];
  return (
    <svg viewBox="0 0 440 440" preserveAspectRatio="xMidYMid slice">
      <rect width="440" height="440" fill="#1d3a34" />
      <g stroke="#a9c4b0" strokeOpacity=".4" fill="none">
        <path d="M220 92 100 190M220 92 340 190M100 190 60 290M100 190 140 290M340 190 300 290M340 190 380 290" />
      </g>
      <path d="M220 92 100 190 140 290V342" fill="none" stroke="#f4b740" strokeWidth="4" />
      {[[220, 92], [100, 190], [340, 190]].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x - 36} y={y - 15} width="72" height="30" fill="#e9e2cc" />
      ))}
      {[60, 140, 300, 380].map((x) => (
        <rect key={x} x={x - 30} y="275" width="60" height="30" fill={x === 140 ? "#f4b740" : "#e9e2cc"} />
      ))}
      {leaves.map((x, column) =>
        [342, 366, 390].map((y, row) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="32" height="18" fill={column === 1 && row === 0 ? "#f4b740" : "#5d8070"} />
        )),
      )}
    </svg>
  );
}

/** A die plan: functional blocks joined by one bus. */
export default function Cover() {
  return (
    <svg viewBox="0 0 440 320" preserveAspectRatio="xMidYMid slice">
      <rect width="440" height="320" fill="#141c2e" />
      <g stroke="#7f92c4" strokeWidth="2" fill="none">
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={`M${120 + i * 20} 22v28M${120 + i * 20} 270v28`} />
        ))}
        <rect x="100" y="50" width="240" height="220" />
      </g>
      <g fill="#2d3b63">
        <rect x="120" y="70" width="90" height="80" />
        <rect x="230" y="70" width="90" height="50" />
        <rect x="120" y="190" width="200" height="60" />
      </g>
      <rect x="230" y="134" width="90" height="42" fill="#8fe3ff" />
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={132 + i * 23} y="205" width="15" height="30" fill={i === 2 ? "#8fe3ff" : "#566aa3"} />
      ))}
      <path d="M165 150v20h65M275 176v14" stroke="#8fe3ff" strokeWidth="4" fill="none" />
    </svg>
  );
}

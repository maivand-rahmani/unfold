/** A stack growing from one end and heap blocks scattered from the other. */
export default function Cover() {
  const heap = [1, 2, 5, 8, 9, 10, 13];
  return (
    <svg viewBox="0 0 440 320" preserveAspectRatio="xMidYMid slice">
      <rect width="440" height="320" fill="#43305c" />
      {Array.from({ length: 48 }, (_, i) => (
        <rect key={i} x={100 + (i % 8) * 31} y={66 + Math.floor(i / 8) * 31} width="27" height="27" fill={i >= 34 ? "#f2c5ff" : heap.includes(i) ? "#ffb06b" : "#6a5386"} />
      ))}
    </svg>
  );
}

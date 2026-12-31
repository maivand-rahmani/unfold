/** Insertion sort, one pass per row, from disorder at the top to order. */
export default function Cover() {
  const values = [6, 2, 9, 4, 11, 1, 8, 3, 10, 5, 7];
  const rows = values.map((_, pass) => [
    ...values.slice(0, pass + 1).sort((a, b) => a - b),
    ...values.slice(pass + 1),
  ]);
  return (
    <svg viewBox="0 0 440 320" preserveAspectRatio="xMidYMid slice">
      <rect width="440" height="320" fill="#efe2c6" />
      {rows.map((row, y) =>
        row.map((value, x) => (
          <rect key={`${y}-${x}`} x={88 + x * 24} y={28 + y * 24} width="22" height="22" fill={`hsl(${value * 4 + 2} 68% ${80 - value * 5}%)`} />
        )),
      )}
    </svg>
  );
}

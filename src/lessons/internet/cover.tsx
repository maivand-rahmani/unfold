/** A request leaving on nested envelopes and its reply coming back. */
export default function Cover() {
  return (
    <svg viewBox="0 0 440 320" preserveAspectRatio="xMidYMid slice">
      <rect width="440" height="320" fill="#1f5663" />
      <g fill="none" stroke="#d8f0ee" strokeOpacity=".45">
        <path d="M60 160C130 48 310 48 380 160M60 160c70 112 250 112 320 0" />
      </g>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={178 + i * 11} y={54 + i * 9} width={84 - i * 22} height={52 - i * 18} fill="none" stroke="#ffd38a" strokeWidth="3" />
      ))}
      <path d="M200 233h40v22h-40z" fill="#d8f0ee" />
      <circle cx="60" cy="160" r="23" fill="#ffd38a" />
      <circle cx="380" cy="160" r="23" fill="#d8f0ee" />
    </svg>
  );
}

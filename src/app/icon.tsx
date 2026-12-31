import { ImageResponse } from "next/og";

export const size = { width: 48, height: 48 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        background: "#f6f3eb",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 3,
          alignItems: "center",
          transform: "rotate(-16deg)",
        }}
      >
        {[26, 21, 16].map((height) => (
          <div
            key={height}
            style={{
              width: 6,
              height,
              background: "#a63722",
              transform: "skewY(-26deg)",
            }}
          />
        ))}
      </div>
    </div>,
    size,
  );
}

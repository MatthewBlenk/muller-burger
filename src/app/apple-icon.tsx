import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Ícone da tela inicial do iPhone: monograma M em latão sobre a noite. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0909",
        }}
      >
        <div
          style={{
            width: 136,
            height: 136,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "6px solid #c9a26a",
            borderRadius: 14,
            color: "#efe6d6",
            fontSize: 96,
            fontWeight: 800,
          }}
        >
          M
        </div>
      </div>
    ),
    size,
  );
}

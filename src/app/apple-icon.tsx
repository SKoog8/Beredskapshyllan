import { ImageResponse } from "next/og";

// Ikonen som visas när någon sparar sajten på hemskärmen i iPhone/iPad.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#3d5a3a" }}>
        <svg width="180" height="180" viewBox="0 0 36 36">
          <rect x="7" y="10" width="8" height="13" rx="1.5" fill="#f2b632" />
          <rect x="9.5" y="8" width="3" height="2.5" rx="0.6" fill="#f2b632" />
          <rect x="17" y="14" width="6" height="9" rx="1" fill="#f4efe4" />
          <rect x="24.5" y="18" width="5" height="5" rx="0.8" fill="#b5502b" />
          <rect x="5" y="23" width="26" height="3" rx="1" fill="#f4efe4" />
        </svg>
      </div>
    ),
    size
  );
}

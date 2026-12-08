import { ImageResponse } from "next/og";

// Delningsbilder (Open Graph) som visas när en länk delas i sociala medier och chattar.
export const OG_SIZE = { width: 1200, height: 630 };

function Mark() {
  return (
    <svg width="72" height="72" viewBox="0 0 36 36">
      <rect width="36" height="36" rx="9" fill="#3d5a3a" />
      <rect x="7" y="10" width="8" height="13" rx="1.5" fill="#f2b632" />
      <rect x="9.5" y="8" width="3" height="2.5" rx="0.6" fill="#f2b632" />
      <rect x="17" y="14" width="6" height="9" rx="1" fill="#f4efe4" />
      <rect x="24.5" y="18" width="5" height="5" rx="0.8" fill="#b5502b" />
      <rect x="5" y="23" width="26" height="3" rx="1" fill="#f4efe4" />
    </svg>
  );
}

export function ogImage({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#f4efe4",
          color: "#1c231f",
          fontFamily: "sans-serif",
          borderBottom: "24px solid #3d5a3a",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Mark />
          <span style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>
            beredskaps<span style={{ color: "#3d5a3a" }}>hyllan</span>
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {eyebrow && (
            <span style={{ fontSize: 28, fontWeight: 700, color: "#3d5a3a", textTransform: "uppercase", letterSpacing: 3 }}>
              {eyebrow}
            </span>
          )}
          <span style={{ fontSize: title.length > 50 ? 58 : 72, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            {title}
          </span>
          <span style={{ fontSize: 30, color: "rgba(28,35,31,0.7)" }}>{subtitle}</span>
        </div>
      </div>
    ),
    OG_SIZE
  );
}

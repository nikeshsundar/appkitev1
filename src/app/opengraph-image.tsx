import { ImageResponse } from "next/og";
import { BRAND } from "@/lib/brand";

// The preview card shown when the site link is shared (X, LinkedIn, iMessage, Slack...).
export const alt = `${BRAND.name}: ${BRAND.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BARS = [18, 22, 20, 27, 25, 33, 31, 42, 47, 58, 66, 81, 96];

export default function OpengraphImage() {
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
          background:
            "radial-gradient(70% 90% at 85% 10%, rgba(156,185,242,0.85), rgba(250,249,246,0) 70%), radial-gradient(60% 70% at 100% 100%, rgba(246,199,168,0.7), rgba(250,249,246,0) 70%), #faf9f6",
          color: "#252525",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "#252525",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
              <path d="M4 17l4.5-5 3.5 3 6-8" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="18.5" cy="6.5" r="2.2" fill="#9cb9f2" />
            </svg>
          </div>
          <div style={{ fontSize: 40, letterSpacing: -1 }}>{BRAND.name}</div>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
            <div style={{ fontSize: 84, lineHeight: 1.02, letterSpacing: -3.5 }}>Find the next app worth building.</div>
            <div style={{ marginTop: 28, fontSize: 28, color: "rgba(37,37,37,0.62)", lineHeight: 1.35 }}>
              Breakout iOS apps, ranking history and niche signals for indie developers.
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 9, height: 260 }}>
            {BARS.map((h, i) => (
              <div
                key={i}
                style={{
                  width: 22,
                  height: `${h}%`,
                  borderRadius: 6,
                  background: i >= BARS.length - 3 ? "#0a52e3" : "rgba(10,82,227,0.22)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}

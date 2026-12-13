import { ImageResponse } from "next/og";

// Home-screen icon for iPhone and iPad ("Add to Home Screen"). iOS rounds the corners itself.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#252525",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width="112" height="112" viewBox="0 0 24 24" fill="none">
          <path d="M4 17l4.5-5 3.5 3 6-8" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="18.5" cy="6.5" r="2.2" fill="#9cb9f2" />
        </svg>
      </div>
    ),
    size,
  );
}

import { ImageResponse } from "next/og";

// Browser-tab icon, drawn from the same mark as the navbar logo.
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 16,
          background: "#252525",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
          <path d="M4 17l4.5-5 3.5 3 6-8" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="18.5" cy="6.5" r="2.4" fill="#9cb9f2" />
        </svg>
      </div>
    ),
    size,
  );
}

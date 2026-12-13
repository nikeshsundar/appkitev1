import { ImageResponse } from "next/og";
import { BRAND } from "@/lib/brand";
import { POSTS, formatDate, getPost } from "@/content/blog";

// Share preview for each article: its title, category and date on the brand background.
export const alt = `${BRAND.name} blog`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.meta.slug }));
}

const ACCENT = { Playbook: "#0a52e3", Signals: "#12a46f", Pricing: "#e5533a" } as const;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  const title = post?.meta.title ?? `${BRAND.name} blog`;
  const category = post?.meta.category ?? "Playbook";
  const accent = ACCENT[category];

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
          background: `radial-gradient(70% 90% at 90% 0%, ${accent}33, rgba(250,249,246,0) 70%), radial-gradient(60% 70% at 100% 100%, rgba(156,185,242,0.6), rgba(250,249,246,0) 70%), #faf9f6`,
          color: "#252525",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                background: "#252525",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path d="M4 17l4.5-5 3.5 3 6-8" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="18.5" cy="6.5" r="2.2" fill="#9cb9f2" />
              </svg>
            </div>
            <div style={{ fontSize: 32, letterSpacing: -0.8 }}>{`${BRAND.name} blog`}</div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              color: accent,
              background: "white",
              borderRadius: 999,
              padding: "10px 24px",
              border: "1px solid rgba(37,37,37,0.08)",
            }}
          >
            {category}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: title.length > 60 ? 62 : 72, lineHeight: 1.06, letterSpacing: -2.5, maxWidth: 1000 }}>{title}</div>
          {post && (
            <div style={{ marginTop: 30, fontSize: 26, color: "rgba(37,37,37,0.55)" }}>
              {`${formatDate(post.meta.date)} · ${post.meta.readingMinutes} min read`}
            </div>
          )}
        </div>
      </div>
    ),
    size,
  );
}

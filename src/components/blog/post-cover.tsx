import clsx from "clsx";
import type { CoverArt, PostCategory } from "@/content/blog/types";

/** Background wash per category, so a glance at a card tells you what kind of post it is. */
const WASH: Record<PostCategory, string> = {
  Playbook:
    "radial-gradient(120% 90% at 0% 0%, rgb(10 82 227 / 0.32), transparent 60%), radial-gradient(90% 80% at 100% 100%, rgb(156 185 242 / 0.6), transparent 60%), #e8eefc",
  Signals:
    "radial-gradient(110% 90% at 100% 0%, rgb(18 164 111 / 0.25), transparent 60%), radial-gradient(90% 80% at 0% 100%, rgb(156 185 242 / 0.5), transparent 60%), #eaf3ee",
  Pricing:
    "radial-gradient(110% 90% at 0% 100%, rgb(229 83 58 / 0.25), transparent 60%), radial-gradient(90% 80% at 100% 0%, rgb(246 199 168 / 0.8), transparent 60%), #f8ece4",
};

const INK: Record<PostCategory, string> = {
  Playbook: "#0a52e3",
  Signals: "#12a46f",
  Pricing: "#e5533a",
};

/** Original abstract artwork for a post: no stock photos needed. */
export function PostCover({
  art,
  category,
  className,
  fit = "cover",
}: {
  art: CoverArt;
  category: PostCategory;
  className?: string;
  /** "cover" fills and crops (cards); "contain" shows the whole drawing (wide article header). */
  fit?: "cover" | "contain";
}) {
  const c = INK[category];
  return (
    <div aria-hidden className={clsx("relative overflow-hidden", className)} style={{ background: WASH[category] }}>
      <svg viewBox="0 0 400 240" preserveAspectRatio={fit === "cover" ? "xMidYMid slice" : "xMidYMid meet"} className="absolute inset-0 h-full w-full">
        {art === "line" && (
          <>
            {[60, 110, 160].map((y) => (
              <line key={y} x1="0" x2="400" y1={y} y2={y} stroke={c} strokeOpacity="0.12" strokeDasharray="3 5" />
            ))}
            <path d="M20 190 C 90 185, 130 175, 180 160 S 270 120, 300 85 S 360 40, 385 30" fill="none" stroke={c} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M20 190 C 90 185, 130 175, 180 160 S 270 120, 300 85 S 360 40, 385 30 L385 240 L20 240Z" fill={c} fillOpacity="0.08" />
            <circle cx="385" cy="30" r="7" fill={c} />
            <circle cx="385" cy="30" r="16" fill={c} fillOpacity="0.15" />
          </>
        )}
        {art === "bars" &&
          [26, 30, 28, 38, 35, 46, 44, 58, 66, 80, 96, 118, 140].map((h, i, arr) => (
            <rect
              key={i}
              x={34 + i * 26}
              y={210 - h}
              width="16"
              height={h}
              rx="4"
              fill={c}
              fillOpacity={i >= arr.length - 3 ? 1 : 0.22}
            />
          ))}
        {art === "grid" &&
          Array.from({ length: 6 * 10 }, (_, i) => {
            const col = i % 10;
            const row = Math.floor(i / 10);
            const hot = (col === 6 && row === 2) || (col === 7 && row === 2) || (col === 6 && row === 3);
            return (
              <rect
                key={i}
                x={28 + col * 35}
                y={22 + row * 34}
                width="27"
                height="27"
                rx="7"
                fill={c}
                fillOpacity={hot ? 1 : 0.07 + ((col * 7 + row * 3) % 5) * 0.035}
              />
            );
          })}
        {art === "dots" &&
          Array.from({ length: 9 * 15 }, (_, i) => {
            const col = i % 15;
            const row = Math.floor(i / 15);
            const d = Math.hypot(col - 10, row - 4);
            return <circle key={i} cx={24 + col * 25} cy={22 + row * 25} r={d < 1 ? 7 : 4} fill={c} fillOpacity={d < 1 ? 1 : Math.max(0.07, 0.55 - d * 0.07)} />;
          })}
        {art === "steps" && (
          <>
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={40 + i * 85} y={170 - i * 38} width="70" height={40 + i * 38} rx="10" fill={c} fillOpacity={0.14 + i * 0.12} />
            ))}
            <path d="M75 140 L160 102 L245 64 L330 26" fill="none" stroke={c} strokeWidth="3" strokeDasharray="1 9" strokeLinecap="round" />
            <circle cx="330" cy="26" r="8" fill={c} />
          </>
        )}
      </svg>
    </div>
  );
}

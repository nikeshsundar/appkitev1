import type { LucideIcon } from "lucide-react";
import clsx from "clsx";

type AppIconProps = {
  icon: LucideIcon;
  tint: [string, string];
  size?: number;
  className?: string;
};

/** An iOS-style squircle app icon built from a gradient and a glyph. */
export function AppIcon({ icon: Icon, tint, size = 40, className }: AppIconProps) {
  return (
    <div
      className={clsx(
        "relative grid shrink-0 place-items-center overflow-hidden shadow-lg ring-1 ring-white/15",
        className,
      )}
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.27,
        background: `linear-gradient(145deg, ${tint[0]}, ${tint[1]})`,
        boxShadow: `0 8px 24px -8px ${tint[0]}80`,
      }}
    >
      <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent" />
      <Icon className="relative text-white" size={size * 0.5} strokeWidth={2} />
    </div>
  );
}

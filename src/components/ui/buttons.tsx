import clsx from "clsx";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md";
};

const SIZES = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-[15px]",
};

/** Solid blue pill with a light sweep that passes across it every few seconds. */
export function ShineButton({ href, children, className, size = "md" }: ButtonProps) {
  return (
    <a
      href={href}
      className={clsx(
        "group relative inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-full bg-blue font-medium text-white shadow-[0_1px_0_rgba(255,255,255,0.25)_inset,0_6px_20px_-8px_rgba(10,82,227,0.8)] transition-[transform,background-color] hover:bg-[#0846c4] active:scale-[0.98]",
        SIZES[size],
        className,
      )}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/35 to-transparent"
      />
      <span className="relative inline-flex items-center gap-1.5">{children}</span>
    </a>
  );
}

/** White pill with a hairline border. */
export function GhostButton({ href, children, className, size = "md" }: ButtonProps) {
  return (
    <a
      href={href}
      className={clsx(
        "inline-flex items-center justify-center gap-1.5 rounded-full border border-line bg-white font-medium text-ink shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors hover:border-ink/25 active:scale-[0.98]",
        SIZES[size],
        className,
      )}
    >
      {children}
    </a>
  );
}

/**
 * Pill whose border is a spinning conic gradient.
 * Technique inspired by "Moving Border Button" from StackBits (stackbits.dev, © Samit Kapoor).
 */
export function MovingBorderButton({ href, children, className, size = "md" }: ButtonProps) {
  return (
    <a
      href={href}
      className={clsx(
        "group relative inline-flex overflow-hidden rounded-full p-[1.5px] shadow-[0_8px_30px_-10px_rgba(10,82,227,0.6)] active:scale-[0.98]",
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute inset-[-200%] animate-spin-slow bg-[conic-gradient(from_90deg,transparent_25%,#9cb9f2_60%,#0a52e3_100%)] transition-[filter] group-hover:brightness-125"
      />
      <span
        className={clsx(
          "relative inline-flex items-center justify-center gap-1.5 rounded-full bg-night font-medium text-white",
          SIZES[size],
        )}
      >
        {children}
      </span>
    </a>
  );
}

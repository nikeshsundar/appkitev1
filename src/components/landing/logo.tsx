import Link from "next/link";
import { BRAND } from "@/lib/brand";

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const box = size === "lg" ? "size-9" : "size-7";
  const text = size === "lg" ? "text-[28px]" : "text-[21px]";
  return (
    <Link href="/" className="flex items-center gap-2" aria-label={`${BRAND.name} home`}>
      <span className={`relative grid ${box} place-items-center rounded-[9px] bg-ink`}>
        <svg viewBox="0 0 24 24" className="size-[62%] text-white" fill="none" aria-hidden>
          <path d="M4 17l4.5-5 3.5 3 6-8" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="18.5" cy="6.5" r="2.2" fill="#9cb9f2" />
        </svg>
      </span>
      <span className={`font-serif ${text} font-medium leading-none tracking-[-0.02em] text-ink`}>
        {BRAND.name}
      </span>
    </Link>
  );
}

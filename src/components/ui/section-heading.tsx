import clsx from "clsx";
import { Reveal } from "./reveal";
import { BlurText } from "./blur-text";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

/** Small uppercase eyebrow, a large light sans headline that blurs in, optional description. */
export function SectionHeading({ eyebrow, title, description, align = "left", className }: SectionHeadingProps) {
  return (
    <div className={clsx(align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl", className)}>
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
      </Reveal>
      <h2 className="mt-4 text-balance text-[34px] font-normal leading-[1.12] tracking-[-0.03em] text-ink sm:text-[44px]">
        <BlurText text={title} inView stagger={0.012} />
      </h2>
      {description && (
        <Reveal delay={0.15}>
          <p className={clsx("mt-5 text-pretty text-[17px] leading-relaxed text-ink/70", align === "center" && "mx-auto max-w-xl")}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}

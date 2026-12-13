import Link from "next/link";
import { Lightbulb, ListChecks } from "lucide-react";

/** Highlighted aside inside an article. */
export function Callout({ title = "Tip", children }: { title?: string; children: React.ReactNode }) {
  return (
    <aside className="not-prose my-8 flex gap-4 rounded-2xl border border-blue/15 bg-blue-soft/50 p-5 sm:p-6">
      <Lightbulb size={20} className="mt-0.5 shrink-0 text-blue" />
      <div>
        <p className="text-[15px] font-medium text-ink">{title}</p>
        <div className="mt-1.5 text-[15.5px] leading-relaxed text-ink/75">{children}</div>
      </div>
    </aside>
  );
}

/** Summary box, usually at the top or bottom of a post. */
export function KeyTakeaways({ items }: { items: React.ReactNode[] }) {
  return (
    <aside className="not-prose my-10 rounded-2xl border border-line bg-white p-6 sm:p-7">
      <p className="flex items-center gap-2 text-[15px] font-medium text-ink">
        <ListChecks size={18} className="text-blue" /> Key takeaways
      </p>
      <ul className="mt-4 space-y-3">
        {items.map((it, i) => (
          <li key={i} className="flex gap-3 text-[15.5px] leading-relaxed text-ink/75">
            <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-blue" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

/** Link to another page on this site (prefetched, no full reload). */
export function A({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href}>{children}</Link>;
}

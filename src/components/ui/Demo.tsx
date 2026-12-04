import { Info } from "lucide-react";

/** Small label on any demo item: stats, logos, case studies, metrics, testimonials. */
export function DemoBadge({ label = "Sample", tone = "ink", className = "" }: { label?: string; tone?: "ink" | "cream"; className?: string }) {
  const colours = tone === "ink" ? "bg-ink text-cream" : "bg-butter text-ink";
  return (
    <span className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[0.7rem] leading-none font-medium tracking-wide ${colours} ${className}`}>
      {label}
    </span>
  );
}

/** Section-level notice explaining that the content is a placeholder. */
export function DemoNote({ children, tone = "ink", className = "" }: { children: React.ReactNode; tone?: "ink" | "cream"; className?: string }) {
  const colours = tone === "ink" ? "text-ink border-ink/35 bg-cream/70" : "text-cream border-cream/40 bg-cream/5";
  return (
    <p className={`flex max-w-2xl items-start gap-2.5 rounded-2xl px-4 py-3 text-sm leading-relaxed border border-dashed ${colours} ${className}`}>
      <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

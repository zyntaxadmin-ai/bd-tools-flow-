import type { ReactNode } from "react";

type Tone = "default" | "ok" | "warn" | "bad";

/**
 * The shared result surface for tools. Styles live in globals.css (.result-card).
 * label: small caption above the figure. figure: the one big number or word. children: details below.
 */
export default function ResultCard({
  label,
  figure,
  tone = "default",
  center = false,
  live = true,
  className = "",
  children,
}: {
  label?: ReactNode;
  figure?: ReactNode;
  tone?: Tone;
  center?: boolean;
  live?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  const cls = ["result-card", tone !== "default" ? `result-card--${tone}` : "", center ? "result-card--center" : "", className].filter(Boolean).join(" ");
  return (
    <section aria-live={live ? "polite" : undefined} className={cls}>
      {label !== undefined && <p className="result-label">{label}</p>}
      {figure !== undefined && <p className="result-figure mt-1">{figure}</p>}
      {children}
    </section>
  );
}

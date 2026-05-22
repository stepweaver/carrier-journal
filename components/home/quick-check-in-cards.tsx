import Link from "next/link";
import { Flame, Route, Scale, Smile } from "lucide-react";

const cards = [
  {
    href: "/field",
    label: "Morale",
    description: "Route Mode",
    icon: Smile,
  },
  {
    href: "/field",
    label: "Heat",
    description: "Route Mode",
    icon: Flame,
  },
  {
    href: "/debrief",
    label: "Effort",
    description: "Debrief",
    icon: Route,
  },
  {
    href: "/debrief",
    label: "Weight",
    description: "Debrief",
    icon: Scale,
  },
] as const;

export function QuickCheckInCards() {
  return (
    <section aria-labelledby="quick-check-ins-heading">
      <h2 id="quick-check-ins-heading" className="cj-kicker mb-3">
        Quick links
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {cards.map(({ href, label, description, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            className="cj-panel flex flex-col gap-2 rounded-xl p-3 transition active:scale-[0.98] hover:border-[var(--cj-cyan)]/40"
          >
            <Icon className="h-5 w-5 text-[var(--cj-cyan)]" aria-hidden />
            <div>
              <p className="font-mono text-sm font-semibold text-[var(--cj-text)]">
                {label}
              </p>
              <p className="font-mono text-xs text-[var(--cj-muted)]">
                {description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

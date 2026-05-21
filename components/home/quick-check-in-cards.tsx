import Link from "next/link";
import { Flame, Route, Scale, Smile } from "lucide-react";

const cards = [
  {
    href: "/log?action=mood",
    label: "Mood",
    description: "Quick pulse check",
    icon: Smile,
    color: "bg-amber-50 text-amber-800 border-amber-100",
  },
  {
    href: "/log?action=heat",
    label: "Heat safety",
    description: "How you're managing",
    icon: Flame,
    color: "bg-orange-50 text-orange-800 border-orange-100",
  },
  {
    href: "/log?action=route",
    label: "Route effort",
    description: "Personal effort level",
    icon: Route,
    color: "bg-sky-50 text-sky-800 border-sky-100",
  },
  {
    href: "/log?action=weight",
    label: "Weight",
    description: "Optional body log",
    icon: Scale,
    color: "bg-violet-50 text-violet-800 border-violet-100",
  },
] as const;

export function QuickCheckInCards() {
  return (
    <section aria-labelledby="quick-check-ins-heading">
      <h2
        id="quick-check-ins-heading"
        className="mb-3 text-sm font-semibold uppercase tracking-wide text-stone-500"
      >
        Quick check-ins
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {cards.map(({ href, label, description, icon: Icon, color }) => (
          <Link
            key={href}
            href={href}
            className={`flex flex-col gap-2 rounded-xl border p-3 transition active:scale-[0.98] hover:shadow-sm ${color}`}
          >
            <Icon className="h-5 w-5" aria-hidden />
            <div>
              <p className="text-sm font-semibold">{label}</p>
              <p className="text-xs opacity-80">{description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

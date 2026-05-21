import Link from "next/link";
import { Flame, Route, Scale, Smile } from "lucide-react";

const cards = [
  {
    href: "/field",
    label: "Mood",
    description: "Route Mode",
    icon: Smile,
    color: "bg-amber-50 text-amber-800 border-amber-100",
  },
  {
    href: "/field",
    label: "Heat",
    description: "Route Mode",
    icon: Flame,
    color: "bg-orange-50 text-orange-800 border-orange-100",
  },
  {
    href: "/debrief",
    label: "Effort",
    description: "Debrief",
    icon: Route,
    color: "bg-sky-50 text-sky-800 border-sky-100",
  },
  {
    href: "/debrief",
    label: "Weight",
    description: "Debrief",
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
        Quick links
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {cards.map(({ href, label, description, icon: Icon, color }) => (
          <Link
            key={label}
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

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  ClipboardList,
  Home,
  MapPin,
  Info,
} from "lucide-react";

const navItems: {
  href: string;
  label: string;
  icon: typeof Home;
  primary?: boolean;
}[] = [
  { href: "/", label: "Deck", icon: Home },
  { href: "/field", label: "Route", icon: MapPin, primary: true },
  { href: "/debrief", label: "Debrief", icon: ClipboardList },
  { href: "/journal", label: "Dispatch", icon: BookOpen },
  { href: "/stats", label: "XP", icon: BarChart3 },
  { href: "/about", label: "About", icon: Info },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-[var(--cj-border)] bg-[var(--cj-bg)]/92 backdrop-blur"
      aria-label="Main"
    >
      <div className="mx-auto flex max-w-lg items-stretch justify-around px-1 pb-[env(safe-area-inset-bottom)]">
        {navItems.map(({ href, label, icon: Icon, primary }) => {
          const active =
            href === "/" ? pathname === "/" : pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              className={`flex min-w-0 flex-1 flex-col items-center gap-0.5 px-0.5 py-2 font-mono text-[10px] font-medium uppercase tracking-wide transition-colors sm:text-[11px] ${
                active
                  ? "text-[var(--cj-cyan)] drop-shadow-[0_0_8px_rgba(34,243,255,0.45)]"
                  : "text-[var(--cj-muted)] hover:text-[var(--cj-text)]"
              } ${primary && !active ? "text-[var(--cj-green)]" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              <Icon
                className={`h-5 w-5 shrink-0 ${
                  active || primary ? "stroke-[2.5]" : ""
                } ${primary ? "text-[var(--cj-green)]" : ""}`}
                aria-hidden
              />
              <span className="truncate">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

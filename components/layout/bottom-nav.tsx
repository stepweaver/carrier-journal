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
  { href: "/", label: "Home", icon: Home },
  { href: "/field", label: "Route", icon: MapPin, primary: true },
  { href: "/debrief", label: "Debrief", icon: ClipboardList },
  { href: "/journal", label: "Journal", icon: BookOpen },
  { href: "/stats", label: "Stats", icon: BarChart3 },
  { href: "/about", label: "About", icon: Info },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-stone-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80"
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
              className={`flex min-w-0 flex-1 flex-col items-center gap-0.5 px-0.5 py-2 text-[10px] font-medium transition-colors sm:text-xs ${
                active
                  ? "text-teal-700"
                  : "text-stone-500 hover:text-stone-800"
              } ${primary && !active ? "text-teal-600" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              <Icon
                className={`h-5 w-5 shrink-0 ${
                  active || primary ? "stroke-[2.5]" : ""
                } ${primary ? "text-teal-600" : ""}`}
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

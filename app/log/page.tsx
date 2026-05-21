import Link from "next/link";
import { LogWaterButton } from "@/components/home/log-water-button";

export const metadata = {
  title: "Log",
};

const logTypes = [
  { id: "water", label: "Water", hint: "Fast 8 oz tap" },
  { id: "mood", label: "Mood", hint: "1–5 scale" },
  { id: "heat", label: "Heat safety", hint: "Personal heat check" },
  { id: "route", label: "Route effort", hint: "How hard the day felt" },
  { id: "weight", label: "Weight", hint: "Optional lbs" },
  { id: "note", label: "Field note", hint: "Short text" },
] as const;

export default async function LogPage({
  searchParams,
}: {
  searchParams: Promise<{ action?: string }>;
}) {
  const { action } = await searchParams;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">
          Log
        </h1>
        <p className="mt-1 text-sm text-stone-600">
          Quick entries for hydration, check-ins, and notes.
        </p>
      </header>

      <LogWaterButton />

      {action && (
        <p className="rounded-lg bg-teal-50 px-3 py-2 text-sm text-teal-800">
          Selected: <span className="font-medium">{action}</span> (forms coming
          next)
        </p>
      )}

      <ul className="space-y-2">
        {logTypes.map(({ id, label, hint }) => (
          <li key={id}>
            <Link
              href={`/log?action=${id}`}
              className="flex items-center justify-between rounded-xl border border-stone-200 bg-white px-4 py-3 transition hover:border-teal-200 hover:bg-teal-50/30"
            >
              <span className="font-medium text-stone-900">{label}</span>
              <span className="text-sm text-stone-500">{hint}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

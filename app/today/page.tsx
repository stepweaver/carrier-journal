import { TodaySummary } from "@/components/home/today-summary";
import { formatDisplayDate } from "@/lib/dates";

export const metadata = {
  title: "Today",
};

export default function TodayPage() {
  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">
          Today
        </h1>
        <p className="mt-1 text-sm text-stone-600">
          {formatDisplayDate(new Date())} — daily overview
        </p>
      </header>

      <TodaySummary />

      <section className="rounded-2xl border border-dashed border-stone-300 bg-white/60 p-4 text-sm text-stone-600">
        <p className="font-medium text-stone-800">Coming soon</p>
        <p className="mt-1">
          Mood, heat safety, route effort, notes, and totals will appear here
          once logging is wired up.
        </p>
      </section>
    </div>
  );
}

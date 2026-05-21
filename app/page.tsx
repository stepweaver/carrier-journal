import Link from "next/link";
import { MapPin } from "lucide-react";
import { QuickCheckInCards } from "@/components/home/quick-check-in-cards";
import { TodaySummary } from "@/components/home/today-summary";
import { getTodayEntry } from "@/lib/daily-entry";
import { getTodayEvents, getTodayWaterTotal } from "@/lib/events";
import { formatDisplayDate } from "@/lib/dates";

export default async function HomePage() {
  const events = await getTodayEvents();
  const entry = await getTodayEntry();
  const waterOunces = getTodayWaterTotal(events);

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-medium text-teal-700">Carrier Journal</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-stone-900">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-stone-600">
          Unofficial personal log — not affiliated with USPS.
        </p>
      </header>

      <Link
        href="/field"
        className="flex w-full items-center justify-center gap-3 rounded-2xl bg-teal-600 px-6 py-5 text-lg font-semibold text-white shadow-md shadow-teal-600/25 transition active:scale-[0.98] hover:bg-teal-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
      >
        <MapPin className="h-7 w-7" aria-hidden />
        Open Route Mode
      </Link>

      <TodaySummary
        dateLabel={formatDisplayDate(new Date())}
        waterOunces={waterOunces}
        hydrationGoal={entry?.hydrationGoal ?? 64}
        checkInDone={entry?.checkInDone ?? false}
      />
      <QuickCheckInCards />
    </div>
  );
}

import { LogWaterButton } from "@/components/home/log-water-button";
import { QuickCheckInCards } from "@/components/home/quick-check-in-cards";
import { TodaySummary } from "@/components/home/today-summary";

export default function HomePage() {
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

      <LogWaterButton />
      <TodaySummary />
      <QuickCheckInCards />
    </div>
  );
}

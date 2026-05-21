import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { formatDisplayDate } from "@/lib/dates";

type TodaySummaryProps = {
  dateLabel?: string;
  waterOunces?: number;
  hydrationGoal?: number;
  checkInDone?: boolean;
};

export function TodaySummary({
  dateLabel = formatDisplayDate(new Date()),
  waterOunces = 0,
  hydrationGoal = 64,
  checkInDone = false,
}: TodaySummaryProps) {
  const progress = hydrationGoal > 0 ? Math.min(waterOunces / hydrationGoal, 1) : 0;

  return (
    <section
      className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm"
      aria-labelledby="today-summary-heading"
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h2
            id="today-summary-heading"
            className="text-sm font-semibold uppercase tracking-wide text-stone-500"
          >
            Today
          </h2>
          <p className="text-base font-medium text-stone-900">{dateLabel}</p>
        </div>
        <Link
          href="/today"
          className="inline-flex items-center gap-0.5 text-sm font-medium text-teal-700 hover:text-teal-800"
        >
          Details
          <ChevronRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      <div className="space-y-3">
        <div>
          <div className="mb-1 flex justify-between text-sm">
            <span className="text-stone-600">Hydration</span>
            <span className="font-medium text-stone-900">
              {waterOunces} / {hydrationGoal} oz
            </span>
          </div>
          <div
            className="h-2 overflow-hidden rounded-full bg-stone-100"
            role="progressbar"
            aria-valuenow={waterOunces}
            aria-valuemin={0}
            aria-valuemax={hydrationGoal}
            aria-label="Hydration progress"
          >
            <div
              className="h-full rounded-full bg-teal-500 transition-all"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>

        <p className="text-sm text-stone-600">
          Daily check-in:{" "}
          <span className={checkInDone ? "font-medium text-teal-700" : ""}>
            {checkInDone ? "Done" : "Not yet"}
          </span>
        </p>
      </div>
    </section>
  );
}

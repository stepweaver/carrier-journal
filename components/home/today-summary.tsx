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
  hydrationGoal = 96,
  checkInDone = false,
}: TodaySummaryProps) {
  const progress = hydrationGoal > 0 ? Math.min(waterOunces / hydrationGoal, 1) : 0;

  return (
    <section
      className="cj-panel rounded-2xl p-4"
      aria-labelledby="today-summary-heading"
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h2 id="today-summary-heading" className="cj-kicker">
            Today&apos;s signal
          </h2>
          <p className="mt-1 font-mono text-sm text-[var(--cj-text)]">
            {dateLabel.toUpperCase()}
          </p>
        </div>
        <Link
          href="/today"
          className="inline-flex items-center gap-0.5 font-mono text-xs text-[var(--cj-cyan)] hover:underline"
        >
          Details
          <ChevronRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      <div className="space-y-3">
        <div>
          <div className="mb-1 flex justify-between font-mono text-xs text-[var(--cj-muted)]">
            <span>Hydration module</span>
            <span>
              {waterOunces} / {hydrationGoal} OZ
            </span>
          </div>
          <div
            className="h-2 overflow-hidden rounded-full bg-[var(--cj-bg-soft)]"
            role="progressbar"
            aria-valuenow={waterOunces}
            aria-valuemin={0}
            aria-valuemax={hydrationGoal}
            aria-label="Hydration progress"
          >
            <div
              className="h-full rounded-full bg-[var(--cj-green)] transition-all"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>

        <p className="font-mono text-xs text-[var(--cj-muted)]">
          Daily check-in:{" "}
          <span className={checkInDone ? "text-[var(--cj-green)]" : "text-[var(--cj-amber)]"}>
            {checkInDone ? "COMPLETE" : "PENDING"}
          </span>
        </p>
      </div>
    </section>
  );
}

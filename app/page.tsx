import Link from "next/link";
import { MapPin } from "lucide-react";
import { QuickCheckInCards } from "@/components/home/quick-check-in-cards";
import { TodaySummary } from "@/components/home/today-summary";
import { hasAdminSession } from "@/lib/auth";
import { getTodayEntry } from "@/lib/daily-entry";
import { getTodayEvents, getTodayWaterTotal } from "@/lib/events";
import { formatDisplayDate } from "@/lib/dates";
import { getAllDailyEntries } from "@/lib/daily-entry";
import { getAllCarrierEvents } from "@/lib/data";
import { computeGameStats } from "@/lib/game";

export default async function HomePage() {
  const events = await getTodayEvents();
  const entry = await getTodayEntry();
  const waterOunces = getTodayWaterTotal(events);
  const unlocked = await hasAdminSession();
  const entries = await getAllDailyEntries();
  const allEvents = await getAllCarrierEvents();
  const game = computeGameStats(entries, allEvents);
  const debriefPending = !entry?.checkInDone;

  return (
    <div className="space-y-6">
      <header>
        <p className="cj-kicker">CJ//COMMAND</p>
        <h1 className="cj-module-title mt-1 text-2xl font-bold">COMMAND DECK</h1>
        <p className="mt-1 text-sm text-[var(--cj-muted)]">
          Unofficial personal field log — not affiliated with USPS.
        </p>
      </header>

      <Link
        href="/field"
        className="cj-button cj-button-primary flex items-center justify-center gap-3 text-lg"
      >
        <MapPin className="h-7 w-7" aria-hidden />
        Open route mode
      </Link>

      <section className="cj-panel space-y-3 rounded-2xl p-4">
        <h2 className="cj-kicker">Mailwalker status</h2>
        <p className="font-mono text-sm text-[var(--cj-text)]">
          LVL {String(game.level).padStart(2, "0")} · {game.totalXp} XP · streak{" "}
          {game.currentStreak}d
        </p>
        <p className="font-mono text-xs text-[var(--cj-muted)]">
          Field session: {unlocked ? "UNLOCKED" : "LOCKED — PIN required on Route Mode"}
        </p>
      </section>

      <TodaySummary
        dateLabel={formatDisplayDate(new Date())}
        waterOunces={waterOunces}
        hydrationGoal={entry?.hydrationGoal ?? 96}
        checkInDone={entry?.checkInDone ?? false}
      />

      <section className="cj-panel rounded-2xl p-4">
        <h2 className="cj-kicker">Debrief queue</h2>
        <p className="mt-2 font-mono text-sm text-[var(--cj-text)]">
          {debriefPending ? "PENDING — end-of-day transmission not filed" : "CLEAR — debrief on file"}
        </p>
        {debriefPending && (
          <Link
            href="/debrief"
            className="mt-3 inline-block font-mono text-xs text-[var(--cj-cyan)] hover:underline"
          >
            Open debrief →
          </Link>
        )}
      </section>

      <QuickCheckInCards />
    </div>
  );
}

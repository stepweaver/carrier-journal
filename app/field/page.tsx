import { AdminPinGate } from "@/components/auth/admin-pin-gate";
import { FieldMode } from "@/components/field/field-mode";
import { Disclaimer } from "@/components/disclaimer";
import { hasAdminSession } from "@/lib/auth";
import {
  getFieldStatus,
  getTodayEvents,
} from "@/lib/events";
import { formatDisplayDate } from "@/lib/dates";
import { getAllDailyEntries, getTodayEntry } from "@/lib/daily-entry";
import { getAllCarrierEvents } from "@/lib/data";
import { computeGameStats } from "@/lib/game";

export const metadata = {
  title: "Route Mode",
};

export default async function FieldPage() {
  const unlocked = await hasAdminSession();

  if (!unlocked) {
    return (
      <div className="space-y-4">
        <AdminPinGate
          title="Route Mode"
          subtitle="Field logging is PIN-gated. Unlock once to log water, breaks, mood, heat notes, and route events."
        />
        <Disclaimer variant="compact" />
      </div>
    );
  }

  const events = await getTodayEvents();
  const status = getFieldStatus(events);
  const entry = await getTodayEntry();
  const entries = await getAllDailyEntries();
  const allEvents = await getAllCarrierEvents();
  const game = computeGameStats(entries, allEvents);

  return (
    <div className="space-y-4">
      <FieldMode
        dateLabel={formatDisplayDate(new Date())}
        level={game.level}
        totalXp={game.totalXp}
        status={status}
        hydrationGoal={entry?.hydrationGoal ?? 96}
      />
      <Disclaimer variant="compact" />
    </div>
  );
}

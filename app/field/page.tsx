import { FieldMode } from "@/components/field/field-mode";
import { Disclaimer } from "@/components/disclaimer";
import {
  getFieldStatus,
  getTodayEvents,
} from "@/lib/events";
import { formatDisplayDate } from "@/lib/dates";
import { getAllDailyEntries } from "@/lib/daily-entry";
import { getAllCarrierEvents } from "@/lib/data";
import { computeGameStats } from "@/lib/game";

export const metadata = {
  title: "Route Mode",
};

export default async function FieldPage() {
  const events = await getTodayEvents();
  const status = getFieldStatus(events);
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
      />
      <Disclaimer variant="compact" />
    </div>
  );
}

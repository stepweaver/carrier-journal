import { AchievementBadge } from "@/components/game/achievement-badge";
import { CharacterCard } from "@/components/game/character-card";
import { StatCard } from "@/components/game/stat-card";
import { getAllDailyEntries } from "@/lib/daily-entry";
import { getAllCarrierEvents } from "@/lib/data";
import { computeGameStats } from "@/lib/game";
import { getTodayEvents, getTodayWaterTotal } from "@/lib/events";

export const metadata = {
  title: "XP Ledger",
};

export default async function StatsPage() {
  const entries = await getAllDailyEntries();
  const allEvents = await getAllCarrierEvents();
  const game = computeGameStats(entries, allEvents);
  const todayEvents = await getTodayEvents();

  const totalMiles = entries.reduce((s, e) => s + (e.milesWalked ?? 0), 0);
  const unlockedCount = game.achievements.filter((a) => a.unlocked).length;

  return (
    <div className="space-y-6">
      <header>
        <p className="cj-kicker">CJ//PROGRESSION</p>
        <h1 className="cj-module-title mt-1 text-2xl font-bold">XP LEDGER</h1>
        <p className="mt-1 text-sm text-[var(--cj-muted)]">
          Mailwalker progression and field badges
        </p>
      </header>

      <CharacterCard stats={game} />

      <div className="grid grid-cols-2 gap-3">
        <StatCard
          label="Today water"
          value={`${getTodayWaterTotal(todayEvents)} OZ`}
        />
        <StatCard label="Total miles" value={totalMiles.toFixed(1)} />
        <StatCard
          label="Badges"
          value={`${unlockedCount}/${game.achievements.length}`}
        />
        <StatCard label="Logged days" value={entries.length} />
      </div>

      <section>
        <h2 className="cj-kicker mb-3">Achievement grid</h2>
        <div className="grid gap-2">
          {game.achievements.map((a) => (
            <AchievementBadge key={a.id} achievement={a} />
          ))}
        </div>
      </section>
    </div>
  );
}

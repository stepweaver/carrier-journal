import { AchievementBadge } from "@/components/game/achievement-badge";
import { CharacterCard } from "@/components/game/character-card";
import { StatCard } from "@/components/game/stat-card";
import { getAllDailyEntries } from "@/lib/daily-entry";
import { getAllCarrierEvents } from "@/lib/data";
import { computeGameStats } from "@/lib/game";
import { getTodayWaterTotal } from "@/lib/events";
import { getTodayEvents } from "@/lib/events";

export const metadata = {
  title: "Stats",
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
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">
          Stats
        </h1>
        <p className="mt-1 text-sm text-stone-600">
          Mailwalker progress and achievements
        </p>
      </header>

      <CharacterCard stats={game} />

      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Today water" value={`${getTodayWaterTotal(todayEvents)} oz`} />
        <StatCard label="Total miles" value={totalMiles.toFixed(1)} />
        <StatCard
          label="Achievements"
          value={`${unlockedCount}/${game.achievements.length}`}
        />
        <StatCard label="Logged days" value={entries.length} />
      </div>

      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-stone-500">
          Achievements
        </h2>
        <div className="grid gap-2">
          {game.achievements.map((a) => (
            <AchievementBadge key={a.id} achievement={a} />
          ))}
        </div>
      </section>
    </div>
  );
}

import type { GameStats } from "@/lib/types";

type CharacterCardProps = {
  stats: GameStats;
};

export function CharacterCard({ stats }: CharacterCardProps) {
  return (
    <section className="rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50 to-white p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
        Mailwalker
      </p>
      <p className="mt-1 text-2xl font-bold text-stone-900">
        Level {stats.level}
      </p>
      <p className="text-sm text-stone-600">{stats.totalXp} XP total</p>
      <p className="mt-2 text-sm text-stone-600">
        Streak: {stats.currentStreak} day{stats.currentStreak === 1 ? "" : "s"}
      </p>
    </section>
  );
}

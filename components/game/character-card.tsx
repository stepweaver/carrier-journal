import type { GameStats } from "@/lib/types";

type CharacterCardProps = {
  stats: GameStats;
};

export function CharacterCard({ stats }: CharacterCardProps) {
  const nextLevelXp = stats.level * 500;
  const progress =
    nextLevelXp > 0 ? Math.min(100, Math.round((stats.totalXp / nextLevelXp) * 100)) : 0;

  return (
    <section className="cj-panel rounded-2xl p-4">
      <p className="cj-kicker">Mailwalker ID</p>
      <p className="mt-1 font-mono text-2xl font-bold text-[var(--cj-text)]">
        MAILWALKER
      </p>
      <p className="font-mono text-xs text-[var(--cj-muted)]">
        Class: Career PTF Initiate
      </p>
      <p className="mt-3 font-mono text-sm text-[var(--cj-cyan)]">
        LVL {String(stats.level).padStart(2, "0")} · {stats.totalXp} XP
      </p>
      <div className="mt-2">
        <div className="mb-1 flex justify-between font-mono text-[10px] text-[var(--cj-muted)]">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-[var(--cj-bg-soft)]">
          <div
            className="h-full bg-[var(--cj-green)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      <p className="mt-3 font-mono text-xs text-[var(--cj-muted)]">
        Streak: {stats.currentStreak} day{stats.currentStreak === 1 ? "" : "s"}
      </p>
    </section>
  );
}

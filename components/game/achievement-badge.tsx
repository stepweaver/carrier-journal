import type { Achievement } from "@/lib/types";

type AchievementBadgeProps = {
  achievement: Achievement;
};

export function AchievementBadge({ achievement }: AchievementBadgeProps) {
  return (
    <div
      className={`rounded-xl border px-3 py-2 font-mono ${
        achievement.unlocked
          ? "border-[var(--cj-green)]/40 bg-[var(--cj-green)]/10"
          : "border-[var(--cj-border)] bg-[var(--cj-bg-soft)] opacity-55"
      }`}
    >
      <p className="text-sm font-semibold text-[var(--cj-text)]">
        [{achievement.unlocked ? "UNLOCKED" : "LOCKED"}] {achievement.name}
      </p>
      <p className="text-xs text-[var(--cj-muted)]">{achievement.description}</p>
    </div>
  );
}

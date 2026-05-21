import type { Achievement } from "@/lib/types";

type AchievementBadgeProps = {
  achievement: Achievement;
};

export function AchievementBadge({ achievement }: AchievementBadgeProps) {
  return (
    <div
      className={`rounded-xl border px-3 py-2 ${
        achievement.unlocked
          ? "border-teal-200 bg-teal-50"
          : "border-stone-200 bg-stone-50 opacity-60"
      }`}
    >
      <p className="text-sm font-semibold text-stone-900">{achievement.name}</p>
      <p className="text-xs text-stone-600">{achievement.description}</p>
    </div>
  );
}

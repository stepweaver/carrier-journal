import type { DailyEntry } from "@/app/generated/prisma/client";
import type { Achievement, AchievementId, CarrierEvent, GameStats } from "@/lib/types";
import { getTodayWaterTotal } from "@/lib/events";
import { startOfLocalDay } from "@/lib/dates";

const ACHIEVEMENT_DEFS: Record<
  AchievementId,
  { name: string; description: string }
> = {
  first_loop: {
    name: "First Loop",
    description: "Logged at least one workday",
  },
  hydration_hero: {
    name: "Hydration Hero",
    description: "5 days with 96+ oz water",
  },
  satchel_legs: {
    name: "Satchel Legs",
    description: "25 total miles walked",
  },
  stormwalker: {
    name: "Stormwalker",
    description: "At least one rain, storm, or snow day",
  },
  heat_check: {
    name: "Heat Check",
    description: "At least one heat day logged",
  },
  dogwise: {
    name: "Dogwise",
    description: "At least one dog encounter day",
  },
  seven_day_streak: {
    name: "Seven-Day Streak",
    description: "Current streak of 7+ days",
  },
  long_loop: {
    name: "The Long Loop",
    description: "At least one day with 10+ miles",
  },
  heavy_satchel: {
    name: "Heavy Satchel",
    description: "5 heavy or brutal mail load days",
  },
  still_standing: {
    name: "Still Standing",
    description: "10 logged workdays",
  },
};

export function levelFromXp(totalXp: number): number {
  return Math.floor(Math.sqrt(totalXp / 250)) + 1;
}

function dayKey(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return startOfLocalDay(d).toISOString().slice(0, 10);
}

export function xpForDay(
  entry: DailyEntry | null,
  events: CarrierEvent[]
): number {
  if (!entry?.checkInDone && events.length === 0) return 0;

  let xp = 0;
  if (entry?.checkInDone || events.length > 0) xp += 100;

  const miles = entry?.milesWalked ?? 0;
  xp += Math.round(miles * 50);
  if (miles >= 10) xp += 250;

  const waterOz = getTodayWaterTotal(events);
  if (waterOz >= 96) xp += 75;

  if (entry?.privateNote?.trim() || entry?.publicNote?.trim()) xp += 50;
  if ((entry?.heatIndexF ?? 0) >= 80 || entry?.heatDay) xp += 100;
  if (entry?.rain || entry?.storm || entry?.snow) xp += 150;
  if (entry?.dogEncounter || events.some((e) => e.eventType === "dog_encounter")) {
    xp += 100;
  }
  if (entry?.mailLoad === "heavy") xp += 75;
  if (entry?.mailLoad === "brutal") xp += 150;

  return xp;
}

export function computeTotalXp(
  entries: DailyEntry[],
  allEvents: CarrierEvent[]
): number {
  const eventsByDay = new Map<string, CarrierEvent[]>();
  for (const e of allEvents) {
    const key = e.eventDate.slice(0, 10);
    eventsByDay.set(key, [...(eventsByDay.get(key) ?? []), e]);
  }

  const entryByDay = new Map<string, DailyEntry>();
  for (const entry of entries) {
    entryByDay.set(dayKey(entry.date), entry);
  }

  const allDays = new Set([...eventsByDay.keys(), ...entryByDay.keys()]);
  let total = 0;

  for (const key of allDays) {
    total += xpForDay(entryByDay.get(key) ?? null, eventsByDay.get(key) ?? []);
  }

  return total;
}

export function computeStreak(entries: DailyEntry[]): number {
  const activeDays = new Set(
    entries
      .filter((e) => e.checkInDone)
      .map((e) => dayKey(e.date))
  );

  if (activeDays.size === 0) return 0;

  let streak = 0;
  const cursor = startOfLocalDay(new Date());

  while (activeDays.has(dayKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

export function evaluateAchievements(
  entries: DailyEntry[],
  allEvents: CarrierEvent[]
): Achievement[] {
  const loggedDays = entries.filter((e) => e.checkInDone).length;

  const hydrationDays = [...new Set(entries.map((e) => dayKey(e.date)))].filter(
    (key) => {
      const dayEvents = allEvents.filter((ev) => ev.eventDate.startsWith(key));
      return getTodayWaterTotal(dayEvents) >= 96;
    }
  ).length;

  const totalMiles = entries.reduce((s, e) => s + (e.milesWalked ?? 0), 0);
  const stormDays = entries.filter((e) => e.rain || e.storm || e.snow).length;
  const heatDays = entries.filter(
    (e) => e.heatDay || (e.heatIndexF ?? 0) >= 80
  ).length;
  const dogDays = new Set([
    ...entries.filter((e) => e.dogEncounter).map((e) => dayKey(e.date)),
    ...allEvents
      .filter((e) => e.eventType === "dog_encounter")
      .map((e) => e.eventDate.slice(0, 10)),
  ]).size;
  const heavyDays = entries.filter(
    (e) => e.mailLoad === "heavy" || e.mailLoad === "brutal"
  ).length;
  const longLoop = entries.some((e) => (e.milesWalked ?? 0) >= 10);
  const streak = computeStreak(entries);

  const unlocked: Record<AchievementId, boolean> = {
    first_loop: loggedDays >= 1 || allEvents.length > 0,
    hydration_hero: hydrationDays >= 5,
    satchel_legs: totalMiles >= 25,
    stormwalker: stormDays >= 1,
    heat_check: heatDays >= 1,
    dogwise: dogDays >= 1,
    seven_day_streak: streak >= 7,
    long_loop: longLoop,
    heavy_satchel: heavyDays >= 5,
    still_standing: loggedDays >= 10,
  };

  return (Object.keys(ACHIEVEMENT_DEFS) as AchievementId[]).map((id) => ({
    id,
    name: ACHIEVEMENT_DEFS[id].name,
    description: ACHIEVEMENT_DEFS[id].description,
    unlocked: unlocked[id],
  }));
}

export function computeGameStats(
  entries: DailyEntry[],
  allEvents: CarrierEvent[]
): GameStats {
  const totalXp = computeTotalXp(entries, allEvents);
  return {
    totalXp,
    level: levelFromXp(totalXp),
    achievements: evaluateAchievements(entries, allEvents),
    currentStreak: computeStreak(entries),
  };
}

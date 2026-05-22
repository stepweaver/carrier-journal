import { DebriefForm } from "@/components/debrief/debrief-form";
import { Disclaimer } from "@/components/disclaimer";
import { hasAdminSession } from "@/lib/auth";
import { getTodayEntry } from "@/lib/daily-entry";
import { formatDisplayDate } from "@/lib/dates";
import type { DailyDebriefInput, MailLoad } from "@/lib/types";

export const metadata = {
  title: "Debrief",
};

export default async function DebriefPage() {
  const hasSession = await hasAdminSession();
  const entry = await getTodayEntry();

  const initial: Partial<DailyDebriefInput> | undefined = entry
    ? {
        weightLbs: entry.weightLbs,
        milesWalked: entry.milesWalked,
        steps: entry.steps,
        sleepHours: entry.sleepHours,
        soreness: entry.soreness,
        energy: entry.energy,
        mood: entry.mood,
        weather: entry.weather,
        temperatureF: entry.temperatureF,
        heatIndexF: entry.heatIndexF,
        difficulty: entry.difficulty,
        mailLoad: entry.mailLoad as MailLoad | null,
        dogEncounter: entry.dogEncounter,
        rain: entry.rain,
        storm: entry.storm,
        snow: entry.snow,
        heatDay: entry.heatDay,
        enjoyedToday: entry.enjoyedToday,
        privateNote: entry.privateNote,
        publicNote: entry.publicNote,
        publishPublic: entry.publishPublic,
        routeEffort: entry.routeEffort,
        heatSafety: entry.heatSafety,
      }
    : undefined;

  return (
    <div className="space-y-4">
      <header>
        <p className="cj-kicker">CJ//TRANSMISSION</p>
        <h1 className="cj-module-title mt-1 text-2xl font-bold">
          END-OF-DAY DEBRIEF
        </h1>
        <p className="mt-1 text-sm text-[var(--cj-muted)]">
          {formatDisplayDate(new Date())} — transmission log
          {hasSession ? " (session unlocked)" : " (PIN required)"}
        </p>
      </header>

      <DebriefForm initial={initial} hasSession={hasSession} />
      <Disclaimer />
    </div>
  );
}

import { prisma } from "@/lib/prisma";
import { startOfLocalDay } from "@/lib/dates";
import type { DailyDebriefInput } from "@/lib/types";

export async function getOrCreateTodayEntry(date = new Date()) {
  const dayStart = startOfLocalDay(date);

  return prisma.dailyEntry.upsert({
    where: { date: dayStart },
    create: { date: dayStart },
    update: {},
  });
}

export async function getTodayEntry(date = new Date()) {
  const dayStart = startOfLocalDay(date);
  return prisma.dailyEntry.findUnique({ where: { date: dayStart } });
}

export async function saveDailyDebrief(
  input: DailyDebriefInput,
  date = new Date()
) {
  const entry = await getOrCreateTodayEntry(date);

  return prisma.dailyEntry.update({
    where: { id: entry.id },
    data: {
      weightLbs: input.weightLbs ?? undefined,
      milesWalked: input.milesWalked ?? undefined,
      steps: input.steps ?? undefined,
      sleepHours: input.sleepHours ?? undefined,
      soreness: input.soreness ?? undefined,
      energy: input.energy ?? undefined,
      mood: input.mood ?? undefined,
      weather: input.weather ?? undefined,
      temperatureF: input.temperatureF ?? undefined,
      heatIndexF: input.heatIndexF ?? undefined,
      difficulty: input.difficulty ?? undefined,
      mailLoad: input.mailLoad ?? undefined,
      dogEncounter: input.dogEncounter ?? undefined,
      rain: input.rain ?? undefined,
      storm: input.storm ?? undefined,
      snow: input.snow ?? undefined,
      heatDay: input.heatDay ?? undefined,
      enjoyedToday: input.enjoyedToday ?? undefined,
      privateNote: input.privateNote ?? undefined,
      publicNote: input.publicNote ?? undefined,
      publishPublic: input.publishPublic ?? undefined,
      routeEffort: input.routeEffort ?? undefined,
      heatSafety: input.heatSafety ?? undefined,
      checkInDone: true,
    },
  });
}

export async function getPublishedJournalEntries() {
  return prisma.dailyEntry.findMany({
    where: {
      publishPublic: true,
      publicNote: { not: null },
      NOT: { publicNote: "" },
    },
    orderBy: { date: "desc" },
    take: 50,
  });
}

export async function getAllDailyEntries() {
  return prisma.dailyEntry.findMany({
    where: { checkInDone: true },
    orderBy: { date: "desc" },
  });
}

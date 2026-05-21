import { prisma } from "@/lib/prisma";
import { startOfLocalDay } from "@/lib/dates";
import type {
  CarrierEvent,
  CarrierEventType,
  CreateCarrierEventInput,
  FieldStatus,
} from "@/lib/types";

function parseMetadata(raw: string | null): Record<string, unknown> {
  if (!raw) return {};
  try {
    return JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return {};
  }
}

function toCarrierEvent(row: {
  id: string;
  createdAt: Date;
  eventDate: Date;
  eventType: string;
  numericValue: number | null;
  textValue: string | null;
  intensity: number | null;
  isPrivate: boolean;
  source: string;
  metadata: string | null;
}): CarrierEvent {
  return {
    id: row.id,
    createdAt: row.createdAt.toISOString(),
    eventDate: row.eventDate.toISOString(),
    eventType: row.eventType as CarrierEventType,
    numericValue: row.numericValue,
    textValue: row.textValue,
    intensity: row.intensity,
    isPrivate: row.isPrivate,
    source: row.source,
    metadata: parseMetadata(row.metadata),
  };
}

export async function getTodayEvents(date = new Date()): Promise<CarrierEvent[]> {
  const dayStart = startOfLocalDay(date);
  const dayEnd = new Date(dayStart);
  dayEnd.setDate(dayEnd.getDate() + 1);

  const rows = await prisma.carrierEvent.findMany({
    where: {
      eventDate: { gte: dayStart, lt: dayEnd },
    },
    orderBy: { createdAt: "asc" },
  });

  return rows.map(toCarrierEvent);
}

export async function createCarrierEvent(
  input: CreateCarrierEventInput,
  date = new Date()
): Promise<CarrierEvent> {
  const row = await prisma.carrierEvent.create({
    data: {
      eventDate: startOfLocalDay(date),
      eventType: input.eventType,
      numericValue: input.numericValue ?? null,
      textValue: input.textValue ?? null,
      intensity: input.intensity ?? null,
      isPrivate: input.isPrivate ?? true,
      source: input.source ?? "field",
      metadata: input.metadata ? JSON.stringify(input.metadata) : null,
    },
  });

  return toCarrierEvent(row);
}

export function getTodayWaterTotal(events: CarrierEvent[]): number {
  return events
    .filter((e) => e.eventType === "water")
    .reduce((sum, e) => sum + (e.numericValue ?? 0), 0);
}

export function getTodayBreakCount(events: CarrierEvent[]): number {
  return events.filter((e) => e.eventType === "break").length;
}

const MOOD_LABELS: Record<number, string> = {
  5: "Feeling good",
  4: "Good",
  3: "Okay",
  2: "Rough",
  1: "Rough",
};

export function getLatestMood(events: CarrierEvent[]): string | null {
  const moodEvents = events.filter((e) => e.eventType === "mood");
  if (moodEvents.length === 0) return null;
  const latest = moodEvents[moodEvents.length - 1];
  const level = latest.intensity ?? latest.numericValue;
  if (level == null) return latest.textValue;
  return MOOD_LABELS[Math.round(level)] ?? latest.textValue ?? "Logged";
}

export function getFieldStatus(events: CarrierEvent[]): FieldStatus {
  const heatNotes = events.filter((e) => e.eventType === "heat_note");
  const hasSymptom = events.some((e) => e.eventType === "symptom_flag");

  return {
    waterOz: getTodayWaterTotal(events),
    breakCount: getTodayBreakCount(events),
    latestMood: getLatestMood(events),
    heatActive: heatNotes.length > 0 || hasSymptom,
    routeStarted: events.some((e) => e.eventType === "route_start"),
    routeEnded: events.some((e) => e.eventType === "route_end"),
  };
}

import { prisma } from "@/lib/prisma";
import type { CarrierEvent, CarrierEventType } from "@/lib/types";

function parseMetadata(raw: string | null): Record<string, unknown> {
  if (!raw) return {};
  try {
    return JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return {};
  }
}

export async function getAllCarrierEvents(): Promise<CarrierEvent[]> {
  const rows = await prisma.carrierEvent.findMany({
    orderBy: { createdAt: "asc" },
  });

  return rows.map((row) => ({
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
  }));
}

"use server";

import { revalidatePath } from "next/cache";
import {
  createCarrierEvent,
  getTodayEvents,
} from "@/lib/events";
import type { CarrierEventType } from "@/lib/types";

async function revalidateField() {
  revalidatePath("/field");
  revalidatePath("/");
  revalidatePath("/stats");
}

export async function logFieldEvent(
  eventType: CarrierEventType,
  options?: {
    numericValue?: number;
    textValue?: string;
    intensity?: number;
  }
) {
  const events = await getTodayEvents();
  const hasRouteStart = events.some((e) => e.eventType === "route_start");

  if (
    !hasRouteStart &&
    eventType !== "route_start" &&
    eventType !== "symptom_flag"
  ) {
    await createCarrierEvent({ eventType: "route_start", source: "field" });
  }

  await createCarrierEvent({
    eventType,
    numericValue: options?.numericValue ?? null,
    textValue: options?.textValue ?? null,
    intensity: options?.intensity ?? null,
    isPrivate: true,
    source: "field",
  });

  await revalidateField();
}

export async function logWater(ounces: number) {
  await logFieldEvent("water", { numericValue: ounces });
}

export async function logBreak() {
  await logFieldEvent("break");
}

export async function logMood(intensity: number, label: string) {
  await logFieldEvent("mood", { intensity, textValue: label });
}

export async function logHeatNote() {
  await logFieldEvent("heat_note", { textValue: "Heat note logged" });
}

export async function logDogEncounter() {
  await logFieldEvent("dog_encounter");
}

export async function logQuickNote(text: string) {
  const trimmed = text.trim();
  if (!trimmed) return;
  await logFieldEvent("quick_note", { textValue: trimmed });
}

export async function logSymptomFlag() {
  await logFieldEvent("symptom_flag", {
    textValue: "User tapped I feel off",
    intensity: 5,
  });
}

export async function logRouteEnd() {
  await logFieldEvent("route_end");
  await revalidateField();
}

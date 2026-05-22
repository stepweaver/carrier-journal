"use server";

import { revalidatePath } from "next/cache";
import { requireAdminSession, type ActionResult } from "@/lib/auth";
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

async function guardWrite(): Promise<ActionResult> {
  return requireAdminSession();
}

export async function logFieldEvent(
  eventType: CarrierEventType,
  options?: {
    numericValue?: number;
    textValue?: string;
    intensity?: number;
  }
): Promise<ActionResult> {
  const auth = await guardWrite();
  if (!auth.ok) return auth;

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
  return { ok: true };
}

export async function logWater(ounces: number): Promise<ActionResult> {
  return logFieldEvent("water", { numericValue: ounces });
}

export async function logBreak(): Promise<ActionResult> {
  return logFieldEvent("break");
}

export async function logMood(
  intensity: number,
  label: string
): Promise<ActionResult> {
  return logFieldEvent("mood", { intensity, textValue: label });
}

export async function logHeatNote(): Promise<ActionResult> {
  return logFieldEvent("heat_note", { textValue: "Heat note logged" });
}

export async function logDogEncounter(): Promise<ActionResult> {
  return logFieldEvent("dog_encounter");
}

export async function logQuickNote(text: string): Promise<ActionResult> {
  const trimmed = text.trim();
  if (!trimmed) return { ok: true };
  return logFieldEvent("quick_note", { textValue: trimmed });
}

export async function logSymptomFlag(): Promise<ActionResult> {
  return logFieldEvent("symptom_flag", {
    textValue: "User tapped I feel off",
    intensity: 5,
  });
}

export async function logRouteEnd(): Promise<ActionResult> {
  const auth = await guardWrite();
  if (!auth.ok) return auth;

  await logFieldEvent("route_end");
  await revalidateField();
  return { ok: true };
}

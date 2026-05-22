"use server";

import { revalidatePath } from "next/cache";
import { hasAdminSession, verifyAdminPin } from "@/lib/auth";
import { saveDailyDebrief } from "@/lib/daily-entry";
import type { DailyDebriefInput, MailLoad } from "@/lib/types";

export type DebriefFormState = {
  ok: boolean;
  error?: string;
};

export async function submitDebrief(
  pin: string,
  data: DailyDebriefInput
): Promise<DebriefFormState> {
  const sessionOk = await hasAdminSession();
  if (!sessionOk && !verifyAdminPin(pin)) {
    return { ok: false, error: "Invalid PIN." };
  }

  const mailLoad = data.mailLoad as MailLoad | null | undefined;
  if (
    mailLoad &&
    !["light", "normal", "heavy", "brutal"].includes(mailLoad)
  ) {
    return { ok: false, error: "Invalid mail load value." };
  }

  await saveDailyDebrief(data);

  revalidatePath("/debrief");
  revalidatePath("/");
  revalidatePath("/stats");
  revalidatePath("/journal");

  return { ok: true };
}

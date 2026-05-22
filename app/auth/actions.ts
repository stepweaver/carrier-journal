"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_MAX_AGE,
  createAdminSessionToken,
  verifyAdminPin,
} from "@/lib/auth";

export type UnlockResult = { ok: true } | { ok: false; error: string };

export async function unlockAdminSession(pin: string): Promise<UnlockResult> {
  if (!verifyAdminPin(pin)) {
    return { ok: false, error: "Invalid PIN." };
  }

  const token = createAdminSessionToken();
  if (!token) {
    return { ok: false, error: "ADMIN_PIN is not configured on the server." };
  }

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ADMIN_SESSION_MAX_AGE,
  });

  revalidatePath("/field");
  revalidatePath("/debrief");

  return { ok: true };
}

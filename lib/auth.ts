import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_SESSION_COOKIE = "cj_admin_session";
/** 12 hours — covers a full route day */
export const ADMIN_SESSION_MAX_AGE = 60 * 60 * 12;

export type ActionResult =
  | { ok: true }
  | { ok: false; error: string };

export function verifyAdminPin(pin: string): boolean {
  const expected = process.env.ADMIN_PIN;
  if (!expected) {
    console.warn("ADMIN_PIN is not set; admin access is blocked.");
    return false;
  }
  return pin === expected;
}

function sessionSecret(): string | null {
  const secret = process.env.ADMIN_PIN;
  if (!secret) return null;
  return secret;
}

export function createAdminSessionToken(): string | null {
  const secret = sessionSecret();
  if (!secret) return null;

  const expiresAt = Date.now() + ADMIN_SESSION_MAX_AGE * 1000;
  const payload = String(expiresAt);
  const signature = createHmac("sha256", secret)
    .update(payload)
    .digest("hex");
  return `${payload}.${signature}`;
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token) return false;

  const secret = sessionSecret();
  if (!secret) return false;

  const dot = token.indexOf(".");
  if (dot <= 0) return false;

  const payload = token.slice(0, dot);
  const signature = token.slice(dot + 1);
  const expected = createHmac("sha256", secret)
    .update(payload)
    .digest("hex");

  try {
    const sigBuf = Buffer.from(signature, "hex");
    const expBuf = Buffer.from(expected, "hex");
    if (sigBuf.length !== expBuf.length) return false;
    if (!timingSafeEqual(sigBuf, expBuf)) return false;
  } catch {
    return false;
  }

  const expiresAt = Number(payload);
  if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) return false;

  return true;
}

export async function hasAdminSession(): Promise<boolean> {
  const cookieStore = await cookies();
  return verifyAdminSessionToken(
    cookieStore.get(ADMIN_SESSION_COOKIE)?.value
  );
}

export async function requireAdminSession(): Promise<ActionResult> {
  if (await hasAdminSession()) return { ok: true };
  return {
    ok: false,
    error: "Not unlocked. Enter your PIN to log field events.",
  };
}

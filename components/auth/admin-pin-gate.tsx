"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { unlockAdminSession } from "@/app/auth/actions";

type AdminPinGateProps = {
  title: string;
  subtitle: string;
};

export function AdminPinGate({ title, subtitle }: AdminPinGateProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [pin, setPin] = useState("");
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="cj-panel space-y-4 rounded-2xl p-5">
      <header>
        <p className="cj-kicker">CJ//ACCESS CONTROL</p>
        <h1 className="cj-module-title mt-1 text-2xl font-bold">{title}</h1>
        <p className="mt-2 text-sm text-[var(--cj-muted)]">{subtitle}</p>
      </header>

      <form
        className="space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          setError(null);
          startTransition(async () => {
            const result = await unlockAdminSession(pin);
            if (result.ok) {
              setPin("");
              router.refresh();
            } else {
              setError(result.error);
            }
          });
        }}
      >
        <div>
          <label className="cj-kicker" htmlFor="admin-pin">
            Enter PIN
          </label>
          <input
            id="admin-pin"
            type="password"
            inputMode="numeric"
            autoComplete="current-password"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[var(--cj-border)] bg-[var(--cj-bg-soft)] px-3 py-3 font-mono text-[var(--cj-text)] outline-none focus:border-[var(--cj-cyan)]"
            required
          />
        </div>

        {error && (
          <p className="rounded-lg border border-[var(--cj-red)]/40 bg-[var(--cj-red)]/10 px-3 py-2 text-sm text-[var(--cj-red)]">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={pending || !pin}
          className="cj-button cj-button-primary disabled:opacity-50"
        >
          {pending ? "Unlocking…" : "Unlock session"}
        </button>
      </form>

      <p className="text-xs text-[var(--cj-muted)]">
        One PIN unlocks Route Mode and Debrief for about 12 hours on this device.
      </p>
    </div>
  );
}

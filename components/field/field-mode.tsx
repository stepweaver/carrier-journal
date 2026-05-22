"use client";

import { useEffect, useState, useTransition } from "react";
import {
  logBreak,
  logDogEncounter,
  logHeatNote,
  logMood,
  logQuickNote,
  logRouteEnd,
  logSymptomFlag,
  logWater,
} from "@/app/field/actions";
import { SafetyCard } from "@/components/disclaimer";
import type { ActionResult } from "@/lib/auth";
import type { FieldStatus } from "@/lib/types";

type FieldModeProps = {
  dateLabel: string;
  level: number;
  totalXp: number;
  status: FieldStatus;
  hydrationGoal: number;
};

function fieldHaptic() {
  if (typeof navigator !== "undefined") {
    navigator.vibrate?.(30);
  }
}

function formatTimeLabel(date = new Date()) {
  return date.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export function FieldMode({
  dateLabel,
  level,
  totalXp,
  status,
  hydrationGoal,
}: FieldModeProps) {
  const [pending, startTransition] = useTransition();
  const [showSafety, setShowSafety] = useState(false);
  const [quickNote, setQuickNote] = useState("");
  const [showQuickNote, setShowQuickNote] = useState(false);
  const [flash, setFlash] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [optimisticWater, setOptimisticWater] = useState(0);

  const waterOz = status.waterOz + (pending ? optimisticWater : 0);
  const hydrationPct =
    hydrationGoal > 0
      ? Math.min(100, Math.round((waterOz / hydrationGoal) * 100))
      : 0;

  useEffect(() => {
    if (!flash) return;
    const timer = window.setTimeout(() => setFlash(null), 2800);
    return () => window.clearTimeout(timer);
  }, [flash]);

  function run(
    action: () => Promise<ActionResult>,
    successMessage: string,
    options?: { optimisticOz?: number }
  ) {
    fieldHaptic();
    setAuthError(null);
    if (options?.optimisticOz) {
      setOptimisticWater((v) => v + options.optimisticOz!);
    }

    startTransition(async () => {
      const result = await action();
      if (options?.optimisticOz) {
        setOptimisticWater(0);
      }
      if (!result.ok) {
        setAuthError(result.error);
        return;
      }
      setFlash(`${successMessage} // ${formatTimeLabel()}`);
    });
  }

  function handleFeelOff() {
    run(
      async () => {
        const result = await logSymptomFlag();
        if (result.ok) setShowSafety(true);
        return result;
      },
      "LOGGED: I FEEL OFF"
    );
  }

  const moodLabel = status.latestMood
    ? status.latestMood.toUpperCase()
    : "—";
  const heatLabel = status.heatActive ? "WATCH" : "CLEAR";

  return (
    <div className="space-y-5">
      <header className="cj-panel rounded-2xl p-4">
        <p className="cj-kicker">CJ//FIELD TERMINAL</p>
        <h1 className="cj-module-title mt-1 text-xl font-bold">
          ROUTE MODE//ACTIVE
        </h1>
        <p className="mt-2 font-mono text-sm text-[var(--cj-muted)]">
          MAILWALKER · LVL {String(level).padStart(2, "0")} · {totalXp} XP
        </p>
        <p className="mt-1 font-mono text-xs text-[var(--cj-cyan)]">
          SHIFT DATE: {dateLabel.toUpperCase()}
        </p>
      </header>

      <section className="cj-panel grid grid-cols-2 gap-3 rounded-2xl p-3">
        <div>
          <p className="cj-kicker">Hydration</p>
          <p className="font-mono text-lg font-bold text-[var(--cj-text)]">
            {waterOz} / {hydrationGoal} OZ
          </p>
        </div>
        <div>
          <p className="cj-kicker">Breaks</p>
          <p className="font-mono text-lg font-bold text-[var(--cj-text)]">
            {String(status.breakCount).padStart(2, "0")}
          </p>
        </div>
        <div>
          <p className="cj-kicker">Morale</p>
          <p className="font-mono text-sm font-bold text-[var(--cj-text)]">
            {moodLabel}
          </p>
        </div>
        <div>
          <p className="cj-kicker">Heat risk</p>
          <p
            className={`font-mono text-sm font-bold ${
              status.heatActive ? "text-[var(--cj-amber)]" : "text-[var(--cj-green)]"
            }`}
          >
            {heatLabel}
          </p>
        </div>
        <div className="col-span-2">
          <div className="mb-1 flex justify-between font-mono text-xs text-[var(--cj-muted)]">
            <span>{hydrationPct}%</span>
            <span>Next nudge: +8 OZ</span>
          </div>
          <div
            className="h-2 overflow-hidden rounded-full bg-[var(--cj-bg-soft)]"
            role="progressbar"
            aria-valuenow={waterOz}
            aria-valuemin={0}
            aria-valuemax={hydrationGoal}
            aria-label="Hydration progress"
          >
            <div
              className="h-full rounded-full bg-[var(--cj-cyan)] transition-all"
              style={{ width: `${hydrationPct}%` }}
            />
          </div>
        </div>
      </section>

      {(flash || authError) && (
        <p
          className={`rounded-xl border px-3 py-2 text-center font-mono text-xs ${
            authError
              ? "border-[var(--cj-red)]/40 text-[var(--cj-red)]"
              : "border-[var(--cj-green)]/40 text-[var(--cj-green)]"
          }`}
          role="status"
        >
          {authError ?? flash}
        </p>
      )}

      {showSafety && <SafetyCard />}

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          disabled={pending}
          className="cj-button cj-button-water disabled:opacity-50"
          onClick={() =>
            run(() => logWater(8), "LOGGED: +8 OZ", { optimisticOz: 8 })
          }
        >
          +8 OZ
        </button>
        <button
          type="button"
          disabled={pending}
          className="cj-button cj-button-water disabled:opacity-50"
          onClick={() =>
            run(() => logWater(16), "LOGGED: +16 OZ", { optimisticOz: 16 })
          }
        >
          +16 OZ
        </button>
        <button
          type="button"
          disabled={pending}
          className="cj-button cj-button-ghost col-span-2 disabled:opacity-50"
          onClick={() => run(() => logBreak(), "LOGGED: BREAK")}
        >
          BREAK
        </button>
        <button
          type="button"
          disabled={pending}
          className="cj-button cj-button-primary disabled:opacity-50"
          onClick={() => run(() => logMood(5, "Feeling good"), "LOGGED: MORALE GOOD")}
        >
          MORALE GOOD
        </button>
        <button
          type="button"
          disabled={pending}
          className="cj-button cj-button-ghost disabled:opacity-50"
          onClick={() => run(() => logMood(3, "Feeling okay"), "LOGGED: MORALE OKAY")}
        >
          MORALE OKAY
        </button>
        <button
          type="button"
          disabled={pending}
          className="cj-button col-span-2 border-[var(--cj-amber)]/50 bg-[var(--cj-amber)]/10 text-[var(--cj-amber)] disabled:opacity-50"
          onClick={() =>
            run(() => logMood(2, "Feeling rough"), "LOGGED: MORALE ROUGH")
          }
        >
          MORALE ROUGH
        </button>
        <button
          type="button"
          disabled={pending}
          className="cj-button cj-button-danger disabled:opacity-50"
          onClick={() => run(() => logHeatNote(), "LOGGED: HEAT NOTE")}
        >
          HEAT NOTE
        </button>
        <button
          type="button"
          disabled={pending}
          className="cj-button cj-button-ghost disabled:opacity-50"
          onClick={() => run(() => logDogEncounter(), "LOGGED: DOG EVENT")}
        >
          DOG EVENT
        </button>
        <button
          type="button"
          disabled={pending}
          className="cj-button cj-button-ghost col-span-2 disabled:opacity-50"
          onClick={() => setShowQuickNote((v) => !v)}
        >
          PRIVATE NOTE
        </button>
      </div>

      {showQuickNote && (
        <form
          className="cj-panel space-y-2 rounded-2xl p-3"
          onSubmit={(e) => {
            e.preventDefault();
            run(async () => {
              const result = await logQuickNote(quickNote);
              if (result.ok) {
                setQuickNote("");
                setShowQuickNote(false);
              }
              return result;
            }, "LOGGED: PRIVATE NOTE");
          }}
        >
          <label className="cj-kicker" htmlFor="quick-note">
            Private note
          </label>
          <textarea
            id="quick-note"
            rows={2}
            value={quickNote}
            onChange={(e) => setQuickNote(e.target.value)}
            placeholder="Policy-safe private note"
            className="w-full rounded-xl border border-[var(--cj-border)] bg-[var(--cj-bg-soft)] px-3 py-2 text-sm text-[var(--cj-text)]"
          />
          <button
            type="submit"
            disabled={pending || !quickNote.trim()}
            className="cj-button cj-button-primary disabled:opacity-50"
          >
            Save note
          </button>
        </form>
      )}

      <button
        type="button"
        disabled={pending}
        className="cj-button border-[var(--cj-amber)]/60 bg-[var(--cj-amber)]/15 text-[var(--cj-amber)] disabled:opacity-50"
        onClick={handleFeelOff}
      >
        I FEEL OFF
      </button>

      <button
        type="button"
        disabled={pending}
        className="cj-button cj-button-ghost disabled:opacity-50"
        onClick={() => run(() => logRouteEnd(), "LOGGED: END ROUTE")}
      >
        END ROUTE
      </button>

      {pending && (
        <p className="text-center font-mono text-xs text-[var(--cj-muted)]">
          Transmitting…
        </p>
      )}
    </div>
  );
}

"use client";

import { useState, useTransition } from "react";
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
import type { FieldStatus } from "@/lib/types";

type FieldModeProps = {
  dateLabel: string;
  level: number;
  totalXp: number;
  status: FieldStatus;
};

const tapButton =
  "flex min-h-[3.25rem] w-full items-center justify-center rounded-2xl px-4 py-4 text-base font-semibold transition active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

export function FieldMode({
  dateLabel,
  level,
  totalXp,
  status,
}: FieldModeProps) {
  const [pending, startTransition] = useTransition();
  const [showSafety, setShowSafety] = useState(false);
  const [quickNote, setQuickNote] = useState("");
  const [showQuickNote, setShowQuickNote] = useState(false);

  function run(action: () => Promise<void>) {
    startTransition(() => {
      void action();
    });
  }

  function handleFeelOff() {
    run(async () => {
      await logSymptomFlag();
      setShowSafety(true);
    });
  }

  return (
    <div className="space-y-5">
      <header>
        <p className="text-sm font-medium text-teal-700">Carrier Journal</p>
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">
          Route Mode
        </h1>
        <p className="mt-1 text-sm text-stone-600">{dateLabel}</p>
        <p className="mt-1 text-sm font-medium text-stone-800">
          Mailwalker · Level {level} · {totalXp} XP
        </p>
      </header>

      <section className="grid grid-cols-2 gap-2 rounded-2xl border border-stone-200 bg-white p-3 text-sm">
        <div>
          <p className="text-stone-500">Water today</p>
          <p className="text-lg font-semibold text-stone-900">
            {status.waterOz} oz
          </p>
        </div>
        <div>
          <p className="text-stone-500">Breaks</p>
          <p className="text-lg font-semibold text-stone-900">
            {status.breakCount}
          </p>
        </div>
        <div>
          <p className="text-stone-500">Latest mood</p>
          <p className="font-semibold text-stone-900">
            {status.latestMood ?? "—"}
          </p>
        </div>
        <div>
          <p className="text-stone-500">Heat status</p>
          <p className="font-semibold text-stone-900">
            {status.heatActive ? "Active" : "Clear"}
          </p>
        </div>
      </section>

      {showSafety && <SafetyCard />}

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          disabled={pending}
          className={`${tapButton} bg-sky-600 text-white hover:bg-sky-700 focus-visible:outline-sky-600`}
          onClick={() => run(() => logWater(8))}
        >
          +8 oz Water
        </button>
        <button
          type="button"
          disabled={pending}
          className={`${tapButton} bg-sky-700 text-white hover:bg-sky-800 focus-visible:outline-sky-700`}
          onClick={() => run(() => logWater(16))}
        >
          +16 oz Water
        </button>
        <button
          type="button"
          disabled={pending}
          className={`${tapButton} col-span-2 border border-stone-200 bg-white text-stone-900 hover:bg-stone-50`}
          onClick={() => run(() => logBreak())}
        >
          Took a break
        </button>
        <button
          type="button"
          disabled={pending}
          className={`${tapButton} bg-emerald-600 text-white hover:bg-emerald-700`}
          onClick={() => run(() => logMood(5, "Feeling good"))}
        >
          Feeling good
        </button>
        <button
          type="button"
          disabled={pending}
          className={`${tapButton} bg-amber-500 text-white hover:bg-amber-600`}
          onClick={() => run(() => logMood(3, "Feeling okay"))}
        >
          Feeling okay
        </button>
        <button
          type="button"
          disabled={pending}
          className={`${tapButton} col-span-2 bg-orange-600 text-white hover:bg-orange-700`}
          onClick={() => run(() => logMood(2, "Feeling rough"))}
        >
          Feeling rough
        </button>
        <button
          type="button"
          disabled={pending}
          className={`${tapButton} bg-red-600 text-white hover:bg-red-700`}
          onClick={() => run(() => logHeatNote())}
        >
          Heat note
        </button>
        <button
          type="button"
          disabled={pending}
          className={`${tapButton} bg-violet-600 text-white hover:bg-violet-700`}
          onClick={() => run(() => logDogEncounter())}
        >
          Dog encounter
        </button>
        <button
          type="button"
          disabled={pending}
          className={`${tapButton} col-span-2 border border-stone-200 bg-white text-stone-900 hover:bg-stone-50`}
          onClick={() => setShowQuickNote((v) => !v)}
        >
          Quick note
        </button>
      </div>

      {showQuickNote && (
        <form
          className="space-y-2"
          onSubmit={(e) => {
            e.preventDefault();
            run(async () => {
              await logQuickNote(quickNote);
              setQuickNote("");
              setShowQuickNote(false);
            });
          }}
        >
          <label className="sr-only" htmlFor="quick-note">
            Quick private note
          </label>
          <textarea
            id="quick-note"
            rows={2}
            value={quickNote}
            onChange={(e) => setQuickNote(e.target.value)}
            placeholder="Private note (keep it policy-safe)"
            className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            disabled={pending || !quickNote.trim()}
            className={`${tapButton} bg-teal-600 text-white hover:bg-teal-700`}
          >
            Save note
          </button>
        </form>
      )}

      <button
        type="button"
        disabled={pending}
        className={`${tapButton} border-2 border-amber-500 bg-amber-100 text-amber-950 hover:bg-amber-200`}
        onClick={handleFeelOff}
      >
        I feel off
      </button>

      <button
        type="button"
        disabled={pending}
        className={`${tapButton} bg-stone-800 text-white hover:bg-stone-900`}
        onClick={() => run(() => logRouteEnd())}
      >
        End route
      </button>

      {pending && (
        <p className="text-center text-sm text-stone-500">Saving…</p>
      )}
    </div>
  );
}

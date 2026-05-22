"use client";

import { useState, useTransition } from "react";
import { submitDebrief } from "@/app/debrief/actions";
import type { DailyDebriefInput, MailLoad } from "@/lib/types";

const inputClass =
  "mt-1 w-full rounded-xl border border-[var(--cj-border)] bg-[var(--cj-bg-soft)] px-3 py-2 text-sm text-[var(--cj-text)]";

type DebriefFormProps = {
  initial?: Partial<DailyDebriefInput>;
  hasSession?: boolean;
};

export function DebriefForm({ initial, hasSession = false }: DebriefFormProps) {
  const [pending, startTransition] = useTransition();
  const [pin, setPin] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    weightLbs: initial?.weightLbs?.toString() ?? "",
    milesWalked: initial?.milesWalked?.toString() ?? "",
    steps: initial?.steps?.toString() ?? "",
    sleepHours: initial?.sleepHours?.toString() ?? "",
    soreness: initial?.soreness?.toString() ?? "",
    energy: initial?.energy?.toString() ?? "",
    mood: initial?.mood?.toString() ?? "",
    weather: initial?.weather ?? "",
    temperatureF: initial?.temperatureF?.toString() ?? "",
    heatIndexF: initial?.heatIndexF?.toString() ?? "",
    difficulty: initial?.difficulty?.toString() ?? "",
    mailLoad: (initial?.mailLoad as MailLoad | undefined) ?? "",
    dogEncounter: initial?.dogEncounter ?? false,
    rain: initial?.rain ?? false,
    storm: initial?.storm ?? false,
    snow: initial?.snow ?? false,
    heatDay: initial?.heatDay ?? false,
    enjoyedToday: initial?.enjoyedToday ?? undefined,
    privateNote: initial?.privateNote ?? "",
    publicNote: initial?.publicNote ?? "",
    publishPublic: initial?.publishPublic ?? false,
    routeEffort: initial?.routeEffort?.toString() ?? "",
    heatSafety: initial?.heatSafety?.toString() ?? "",
  });

  function num(value: string): number | null {
    const n = parseFloat(value);
    return Number.isFinite(n) ? n : null;
  }

  function int(value: string): number | null {
    const n = parseInt(value, 10);
    return Number.isFinite(n) ? n : null;
  }

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        setError(null);
        setMessage(null);
        startTransition(async () => {
          const result = await submitDebrief(pin, {
            weightLbs: num(form.weightLbs),
            milesWalked: num(form.milesWalked),
            steps: int(form.steps),
            sleepHours: num(form.sleepHours),
            soreness: int(form.soreness),
            energy: int(form.energy),
            mood: int(form.mood),
            weather: form.weather || null,
            temperatureF: num(form.temperatureF),
            heatIndexF: num(form.heatIndexF),
            difficulty: int(form.difficulty),
            mailLoad: (form.mailLoad as MailLoad) || null,
            dogEncounter: form.dogEncounter,
            rain: form.rain,
            storm: form.storm,
            snow: form.snow,
            heatDay: form.heatDay,
            enjoyedToday:
              form.enjoyedToday === undefined ? null : form.enjoyedToday,
            privateNote: form.privateNote || null,
            publicNote: form.publicNote || null,
            publishPublic: form.publishPublic,
            routeEffort: int(form.routeEffort),
            heatSafety: int(form.heatSafety),
          });

          if (result.ok) {
            setMessage("Debrief saved.");
          } else {
            setError(result.error ?? "Could not save debrief.");
          }
        });
      }}
    >
      {!hasSession && (
        <div>
          <label className="cj-kicker" htmlFor="pin">
            PIN
          </label>
          <input
            id="pin"
            type="password"
            inputMode="numeric"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            className={inputClass}
            required
          />
        </div>
      )}
      {hasSession && (
        <p className="cj-chip">Field session unlocked — PIN not required</p>
      )}

      <Field
        label="Weight (lbs)"
        value={form.weightLbs}
        onChange={(v) => setForm((f) => ({ ...f, weightLbs: v }))}
      />
      <Field
        label="Miles walked"
        value={form.milesWalked}
        onChange={(v) => setForm((f) => ({ ...f, milesWalked: v }))}
      />
      <Field
        label="Steps"
        value={form.steps}
        onChange={(v) => setForm((f) => ({ ...f, steps: v }))}
      />
      <Field
        label="Sleep (hours)"
        value={form.sleepHours}
        onChange={(v) => setForm((f) => ({ ...f, sleepHours: v }))}
      />

      <div className="grid grid-cols-2 gap-3">
        <Field
          label="Soreness (1–5)"
          value={form.soreness}
          onChange={(v) => setForm((f) => ({ ...f, soreness: v }))}
        />
        <Field
          label="Energy (1–5)"
          value={form.energy}
          onChange={(v) => setForm((f) => ({ ...f, energy: v }))}
        />
      </div>

      <Field
        label="Mood (1–5)"
        value={form.mood}
        onChange={(v) => setForm((f) => ({ ...f, mood: v }))}
      />

      <div>
        <label className="cj-kicker">Mail load</label>
        <select
          value={form.mailLoad}
          onChange={(e) =>
            setForm((f) => ({ ...f, mailLoad: e.target.value as MailLoad | "" }))
          }
          className={inputClass}
        >
          <option value="">—</option>
          <option value="light">Light</option>
          <option value="normal">Normal</option>
          <option value="heavy">Heavy</option>
          <option value="brutal">Brutal</option>
        </select>
      </div>

      <Field
        label="Weather"
        value={form.weather}
        onChange={(v) => setForm((f) => ({ ...f, weather: v }))}
      />

      <div className="grid grid-cols-2 gap-3">
        <Field
          label="Temp °F"
          value={form.temperatureF}
          onChange={(v) => setForm((f) => ({ ...f, temperatureF: v }))}
        />
        <Field
          label="Heat index °F"
          value={form.heatIndexF}
          onChange={(v) => setForm((f) => ({ ...f, heatIndexF: v }))}
        />
      </div>

      <div className="flex flex-wrap gap-3 text-sm">
        {(
          [
            ["dogEncounter", "Dog encounter"],
            ["rain", "Rain"],
            ["storm", "Storm"],
            ["snow", "Snow"],
            ["heatDay", "Heat day"],
          ] as const
        ).map(([key, label]) => (
          <label key={key} className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form[key]}
              onChange={(e) =>
                setForm((f) => ({ ...f, [key]: e.target.checked }))
              }
            />
            {label}
          </label>
        ))}
      </div>

      <div>
        <label className="cj-kicker">Private note</label>
        <textarea
          rows={3}
          value={form.privateNote}
          onChange={(e) =>
            setForm((f) => ({ ...f, privateNote: e.target.value }))
          }
          className={inputClass}
        />
      </div>

      <div>
        <label className="cj-kicker">Public-safe note</label>
        <textarea
          rows={3}
          value={form.publicNote}
          onChange={(e) =>
            setForm((f) => ({ ...f, publicNote: e.target.value }))
          }
          className={inputClass}
        />
        <label className="mt-2 flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.publishPublic}
            onChange={(e) =>
              setForm((f) => ({ ...f, publishPublic: e.target.checked }))
            }
          />
          Publish on journal (public-safe only)
        </label>
      </div>

      {error && (
        <p className="rounded-lg border border-[var(--cj-red)]/40 bg-[var(--cj-red)]/10 px-3 py-2 text-sm text-[var(--cj-red)]">
          {error}
        </p>
      )}
      {message && (
        <p className="rounded-lg border border-[var(--cj-green)]/40 bg-[var(--cj-green)]/10 px-3 py-2 text-sm text-[var(--cj-green)]">
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="cj-button cj-button-primary disabled:opacity-50"
      >
        {pending ? "Saving…" : "Save debrief"}
      </button>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="cj-kicker">{label}</label>
      <input
        type="text"
        inputMode="decimal"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      />
    </div>
  );
}

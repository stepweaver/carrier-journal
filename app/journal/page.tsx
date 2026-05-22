import { Disclaimer } from "@/components/disclaimer";
import { getPublishedJournalEntries } from "@/lib/daily-entry";
import { formatDisplayDate } from "@/lib/dates";

export const metadata = {
  title: "Field Dispatches",
};

export default async function JournalPage() {
  const entries = await getPublishedJournalEntries();

  return (
    <div className="space-y-4">
      <header>
        <p className="cj-kicker">CJ//PUBLIC CHANNEL</p>
        <h1 className="cj-module-title mt-1 text-2xl font-bold">
          FIELD DISPATCHES
        </h1>
        <p className="mt-1 text-sm text-[var(--cj-muted)]">
          Public-safe entries only. Private notes never appear here.
        </p>
      </header>

      {entries.length === 0 ? (
        <p className="cj-panel rounded-xl px-4 py-8 text-center text-sm text-[var(--cj-muted)]">
          No transmissions yet. Mark a public-safe note in Debrief to publish
          here.
        </p>
      ) : (
        <ul className="space-y-3">
          {entries.map((entry) => (
            <li key={entry.id} className="cj-dispatch rounded-xl p-4">
              <p className="font-mono text-xs font-bold uppercase tracking-wide text-[var(--cj-ink)]/70">
                FIELD DISPATCH // {formatDisplayDate(entry.date).toUpperCase()}
              </p>
              <p className="mt-2 whitespace-pre-wrap font-mono text-sm text-[var(--cj-ink)]">
                {entry.publicNote}
              </p>
            </li>
          ))}
        </ul>
      )}

      <Disclaimer variant="compact" />
    </div>
  );
}

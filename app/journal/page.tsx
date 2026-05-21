import { Disclaimer } from "@/components/disclaimer";
import { getPublishedJournalEntries } from "@/lib/daily-entry";
import { formatDisplayDate } from "@/lib/dates";

export const metadata = {
  title: "Journal",
};

export default async function JournalPage() {
  const entries = await getPublishedJournalEntries();

  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">
          Journal
        </h1>
        <p className="mt-1 text-sm text-stone-600">
          Public-safe entries only. Private notes never appear here.
        </p>
      </header>

      {entries.length === 0 ? (
        <p className="rounded-xl border border-dashed border-stone-300 bg-white px-4 py-8 text-center text-sm text-stone-600">
          No published entries yet. Mark a public-safe note in Debrief to share
          here.
        </p>
      ) : (
        <ul className="space-y-3">
          {entries.map((entry) => (
            <li
              key={entry.id}
              className="rounded-xl border border-stone-200 bg-white p-4"
            >
              <p className="text-xs font-medium text-stone-500">
                {formatDisplayDate(entry.date)}
              </p>
              <p className="mt-2 whitespace-pre-wrap text-sm text-stone-800">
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

import { History } from "lucide-react";

export const metadata = {
  title: "History",
};

export default function HistoryPage() {
  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">
          History
        </h1>
        <p className="mt-1 text-sm text-stone-600">
          Browse past days and trends.
        </p>
      </header>

      <div className="flex flex-col items-center rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-12 text-center">
        <History className="h-10 w-10 text-stone-400" aria-hidden />
        <p className="mt-4 font-medium text-stone-800">History coming soon</p>
        <p className="mt-2 max-w-xs text-sm text-stone-600">
          Daily entries, hydration charts, and field notes will show up here
          after the data layer is connected.
        </p>
      </div>
    </div>
  );
}

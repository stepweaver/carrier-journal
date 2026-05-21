import { Settings } from "lucide-react";

export const metadata = {
  title: "Settings",
};

export default function SettingsPage() {
  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">
          Settings
        </h1>
        <p className="mt-1 text-sm text-stone-600">
          Reminders, goals, and app preferences.
        </p>
      </header>

      <div className="flex flex-col items-center rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-12 text-center">
        <Settings className="h-10 w-10 text-stone-400" aria-hidden />
        <p className="mt-4 font-medium text-stone-800">Settings coming soon</p>
        <p className="mt-2 max-w-xs text-sm text-stone-600">
          Hydration goals, reminder times, and export options will live here.
        </p>
      </div>

      <p className="text-center text-xs text-stone-500">
        Carrier Journal · unofficial personal tool
      </p>
    </div>
  );
}

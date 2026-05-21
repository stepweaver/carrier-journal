import Link from "next/link";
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
          Environment and deployment notes.
        </p>
      </header>

      <div className="rounded-xl border border-stone-200 bg-white p-4 text-sm text-stone-700">
        <p>
          Set <code className="rounded bg-stone-100 px-1">ADMIN_PIN</code> in{" "}
          <code className="rounded bg-stone-100 px-1">.env</code> for Debrief
          access.
        </p>
        <p className="mt-2">
          See{" "}
          <Link href="/about" className="font-medium text-teal-700 hover:underline">
            About
          </Link>{" "}
          for policy-safe logging guidance.
        </p>
      </div>

      <p className="text-center text-xs text-stone-500">
        <Settings className="mr-1 inline h-3 w-3" aria-hidden />
        Carrier Journal · unofficial personal tool
      </p>
    </div>
  );
}

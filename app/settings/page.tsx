import Link from "next/link";
import { Settings } from "lucide-react";

export const metadata = {
  title: "Settings",
};

export default function SettingsPage() {
  return (
    <div className="space-y-4">
      <header>
        <p className="cj-kicker">CJ//CONFIG</p>
        <h1 className="cj-module-title mt-1 text-2xl font-bold">Settings</h1>
        <p className="mt-1 text-sm text-[var(--cj-muted)]">
          Environment and deployment notes.
        </p>
      </header>

      <div className="cj-panel rounded-xl p-4 text-sm text-[var(--cj-muted)]">
        <p>
          Set <code className="rounded bg-[var(--cj-bg-soft)] px-1 text-[var(--cj-cyan)]">ADMIN_PIN</code> in{" "}
          <code className="rounded bg-[var(--cj-bg-soft)] px-1 text-[var(--cj-cyan)]">.env</code> for Route Mode
          and Debrief. One PIN unlocks a 12-hour session cookie on this device.
        </p>
        <p className="mt-2">
          See{" "}
          <Link href="/about" className="font-medium text-[var(--cj-cyan)] hover:underline">
            About
          </Link>{" "}
          for policy-safe logging guidance.
        </p>
      </div>

      <p className="text-center text-xs text-[var(--cj-muted)]">
        <Settings className="mr-1 inline h-3 w-3" aria-hidden />
        Carrier Journal · unofficial personal tool
      </p>
    </div>
  );
}

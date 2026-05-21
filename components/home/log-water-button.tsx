import Link from "next/link";
import { Droplets } from "lucide-react";

export function LogWaterButton() {
  return (
    <Link
      href="/log?action=water"
      className="flex w-full items-center justify-center gap-3 rounded-2xl bg-teal-600 px-6 py-5 text-lg font-semibold text-white shadow-md shadow-teal-600/25 transition active:scale-[0.98] hover:bg-teal-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
    >
      <Droplets className="h-7 w-7" aria-hidden />
      Log water
    </Link>
  );
}

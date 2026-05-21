import { Disclaimer } from "@/components/disclaimer";
import Link from "next/link";

export const metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-stone-900">
          About
        </h1>
        <p className="mt-1 text-sm text-stone-600">
          An unofficial personal fitness and field-notes journal about becoming
          a mail carrier.
        </p>
      </header>

      <section className="space-y-3 text-sm text-stone-700">
        <p>
          Carrier Journal helps you log hydration, mood, heat, subjective effort,
          and reflections with almost no friction while on the route.
        </p>
        <p className="font-medium text-stone-900">Design principle</p>
        <p className="rounded-xl bg-teal-50 px-3 py-2 text-teal-900">
          If it takes more than five seconds in the field, it probably will not
          get used.
        </p>
        <p className="font-medium text-stone-900">Policy-safe tracking</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Personal wellness: water, mood, heat, subjective mail load</li>
          <li>Private notes stay private; only public-safe notes can publish</li>
          <li>
            Do not log route numbers, addresses, customer or coworker names,
            scanner data, or official mail volume
          </li>
        </ul>
        <p>
          Use subjective mail load: light, normal, heavy, or brutal — not piece
          counts.
        </p>
      </section>

      <Disclaimer />

      <p className="text-sm">
        <Link href="/field" className="font-medium text-teal-700 hover:underline">
          Open Route Mode
        </Link>
      </p>
    </div>
  );
}

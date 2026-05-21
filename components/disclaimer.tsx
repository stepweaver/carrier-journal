type DisclaimerProps = {
  variant?: "full" | "compact";
};

export function Disclaimer({ variant = "full" }: DisclaimerProps) {
  if (variant === "compact") {
    return (
      <p className="text-xs text-stone-500">
        Carrier Journal is a personal journal. It is not affiliated with,
        endorsed by, or representative of the United States Postal Service.
      </p>
    );
  }

  return (
    <div className="space-y-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-3 text-xs text-stone-600">
      <p>
        Carrier Journal is a personal journal. It is not affiliated with,
        endorsed by, or representative of the United States Postal Service.
      </p>
      <p>
        This app is a personal reminder and logging tool, not a medical device.
        It does not diagnose or replace workplace safety procedures, medical
        care, emergency services, or official employer safety guidance.
      </p>
    </div>
  );
}

export function SafetyCard() {
  return (
    <div
      className="rounded-2xl border-2 border-amber-400 bg-amber-50 p-4 text-amber-950"
      role="alert"
    >
      <h2 className="text-lg font-bold">Stop and cool down.</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
        <li>Find shade, AC, or a cooler place if possible.</li>
        <li>Drink water if you can.</li>
        <li>
          Consider electrolytes if you have been sweating for hours.
        </li>
        <li>Tell someone you are not feeling right.</li>
        <li>Follow workplace safety procedures.</li>
        <li>
          If symptoms are severe or worsening, call emergency services.
        </li>
      </ul>
    </div>
  );
}

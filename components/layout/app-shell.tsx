import { BottomNav } from "@/components/layout/bottom-nav";

type AppShellProps = {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
};

export function AppShell({ children, title, subtitle }: AppShellProps) {
  return (
    <div className="mx-auto flex min-h-full w-full max-w-lg flex-col bg-stone-50">
      {(title || subtitle) && (
        <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-stone-50/95 px-4 py-4 backdrop-blur">
          {title && (
            <h1 className="text-lg font-semibold tracking-tight text-stone-900">
              {title}
            </h1>
          )}
          {subtitle && (
            <p className="mt-0.5 text-sm text-stone-600">{subtitle}</p>
          )}
        </header>
      )}
      <main className="flex-1 px-4 pb-28 pt-4">{children}</main>
      <BottomNav />
    </div>
  );
}

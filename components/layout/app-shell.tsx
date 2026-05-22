import { BottomNav } from "@/components/layout/bottom-nav";

type AppShellProps = {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
};

export function AppShell({ children, title, subtitle }: AppShellProps) {
  return (
    <div className="cj-grid-bg mx-auto flex min-h-full w-full max-w-lg flex-col bg-[var(--cj-bg)]">
      {(title || subtitle) && (
        <header className="sticky top-0 z-40 border-b border-[var(--cj-border)] bg-[var(--cj-bg)]/95 px-4 py-4 backdrop-blur">
          {title && (
            <h1 className="cj-module-title text-lg font-semibold">{title}</h1>
          )}
          {subtitle && (
            <p className="mt-0.5 text-sm text-[var(--cj-muted)]">{subtitle}</p>
          )}
        </header>
      )}
      <main className="flex-1 px-4 pb-28 pt-4">{children}</main>
      <BottomNav />
    </div>
  );
}

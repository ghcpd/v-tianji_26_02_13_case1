import type { ReactNode } from 'react';

export interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-4">
        <h1 className="text-xl font-semibold">Dashboard UI</h1>
      </header>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}

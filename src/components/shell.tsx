import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

const NAV = [
  { to: "/", label: "Campaign" },
  { to: "/verify", label: "Verifier" },
  { to: "/grid", label: "No-three" },
  { to: "/log", label: "Log" },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh overflow-x-hidden bg-bg text-fg">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <Link to="/" className="flex items-baseline gap-3 no-underline">
            <span className="font-serif text-xl font-semibold tracking-tight text-fg">
              Witness
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Extremal lab
            </span>
          </Link>
          <nav className="flex flex-wrap items-center gap-x-1 gap-y-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-sm px-2 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted no-underline transition-colors duration-150 hover:text-fg"
                activeProps={{ className: "text-fg" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <div className="h-px bg-rule/80" />
      {children}
    </div>
  );
}

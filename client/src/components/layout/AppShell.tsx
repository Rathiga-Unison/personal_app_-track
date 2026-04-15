import type { PropsWithChildren } from "react";
import { NavLink } from "react-router-dom";
import { cn } from "../../lib/utils";

export function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen text-slate-50">
      <header className="border-b border-white/10 bg-slate-950/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-teal-300/70">Daily planner</p>
            <h1 className="text-2xl font-semibold">Meeting Scheduler</h1>
          </div>
          <nav className="flex gap-2 rounded-full border border-white/10 bg-white/5 p-1">
            {[
              { to: "/today", label: "Today" },
              { to: "/schedule", label: "Schedule" }
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "rounded-full px-4 py-2 text-sm transition",
                    isActive ? "bg-teal-500 text-slate-950" : "text-slate-300 hover:text-white"
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
    </div>
  );
}
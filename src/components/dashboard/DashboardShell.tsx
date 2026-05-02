import { Link, NavLink, useLocation } from "react-router-dom";
import { Building2, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export type NavItem = { to: string; label: string; icon: LucideIcon };

export function DashboardShell({
  title,
  subtitle,
  nav,
  children,
  badge,
}: {
  title: string;
  subtitle?: string;
  nav: NavItem[];
  children: ReactNode;
  badge?: string;
}) {
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen bg-surface">
      <div className="grid lg:grid-cols-[260px_1fr]">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col border-r border-border bg-card sticky top-0 h-screen">
          <Link to="/" className="flex items-center gap-2 p-6 border-b border-border">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary shadow-glow">
              <Building2 className="h-5 w-5 text-primary-foreground" />
            </span>
            <span className="font-display text-lg font-bold">HostelHub</span>
          </Link>
          <div className="px-3 py-4">
            {badge && (
              <p className="px-3 pb-3 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{badge}</p>
            )}
            <nav className="space-y-1">
              {nav.map((item) => {
                const active = pathname === item.to || pathname.startsWith(item.to + "/");
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
                      active
                        ? "bg-primary-soft text-primary-deep"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>
          </div>
          <div className="mt-auto p-4">
            <div className="rounded-2xl bg-gradient-hero p-4 border border-border">
              <p className="text-xs font-semibold text-primary-deep">Need help?</p>
              <p className="text-xs text-muted-foreground mt-1">Our team responds within 5 minutes.</p>
              <button className="mt-3 text-xs font-semibold text-primary hover:underline">Contact support →</button>
            </div>
          </div>
        </aside>

        {/* Main */}
        <div className="min-w-0">
          <header className="sticky top-0 z-30 backdrop-blur-xl bg-background/80 border-b border-border">
            <div className="px-6 lg:px-10 py-5 flex items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-xl md:text-2xl font-bold tracking-tight">{title}</h1>
                {subtitle && <p className="text-xs md:text-sm text-muted-foreground mt-0.5">{subtitle}</p>}
              </div>
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-full bg-accent-soft border border-accent/20">
                  <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                  <span className="text-xs font-semibold text-accent-foreground">Live</span>
                </div>
                <div className="h-9 w-9 rounded-full bg-gradient-primary grid place-items-center text-primary-foreground font-bold text-sm shadow-glow">
                  HH
                </div>
              </div>
            </div>
            {/* Mobile nav scroller */}
            <div className="lg:hidden border-t border-border overflow-x-auto">
              <nav className="flex gap-1 px-4 py-2">
                {nav.map((item) => {
                  const active = pathname === item.to;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={cn(
                        "flex items-center gap-2 px-3 py-2 rounded-full text-xs font-medium whitespace-nowrap",
                        active ? "bg-primary-soft text-primary-deep" : "text-muted-foreground hover:bg-secondary"
                      )}
                    >
                      <item.icon className="h-3.5 w-3.5" />
                      {item.label}
                    </NavLink>
                  );
                })}
              </nav>
            </div>
          </header>
          <main className="px-6 lg:px-10 py-8">{children}</main>
        </div>
      </div>
    </div>
  );
}

export function StatCard({
  label,
  value,
  delta,
  icon: Icon,
  tone = "primary",
}: {
  label: string;
  value: string;
  delta?: string;
  icon: LucideIcon;
  tone?: "primary" | "accent" | "warning";
}) {
  const toneMap = {
    primary: "bg-primary-soft text-primary-deep",
    accent: "bg-accent-soft text-accent-foreground",
    warning: "bg-warning/10 text-warning-foreground",
  };
  return (
    <div className="rounded-2xl bg-card border border-border p-5 shadow-soft hover:shadow-card transition-shadow">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <span className={cn("grid h-9 w-9 place-items-center rounded-xl", toneMap[tone])}>
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <p className="font-display text-2xl font-bold mt-3">{value}</p>
      {delta && <p className="text-xs text-accent font-medium mt-1">{delta}</p>}
    </div>
  );
}

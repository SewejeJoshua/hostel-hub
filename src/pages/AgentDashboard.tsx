import { DashboardShell, StatCard } from "@/components/dashboard/DashboardShell";
import { Home, Upload, ListChecks, Inbox, Wallet, Star, ShieldCheck, BarChart3, Plus, ArrowUpRight, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { properties, formatPrice } from "@/data/properties";

const nav = [
  { to: "/agent", label: "Overview", icon: Home },
  { to: "/agent/upload", label: "Upload property", icon: Upload },
  { to: "/agent/listings", label: "My listings", icon: ListChecks },
  { to: "/agent/requests", label: "Requests", icon: Inbox },
  { to: "/agent/earnings", label: "Earnings", icon: Wallet },
  { to: "/agent/ratings", label: "Ratings", icon: Star },
  { to: "/agent/analytics", label: "Analytics", icon: BarChart3 },
];

const AgentDashboard = () => {
  return (
    <DashboardShell title="Agent overview" subtitle="Manage your portfolio and bookings" nav={nav} badge="Agent">
      {/* Verification banner */}
      <div className="rounded-2xl bg-accent-soft border border-accent/20 p-5 mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-accent-foreground shadow-mint">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="font-display font-semibold text-accent-foreground">Verified Agent · Tier 2</p>
            <p className="text-xs text-accent-foreground/80">Your identity, ID and 6 properties have been verified.</p>
          </div>
        </div>
        <Button variant="mint" size="sm">Upgrade to Tier 3</Button>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatCard label="Active listings" value="14" delta="+2 this month" icon={ListChecks} tone="primary" />
        <StatCard label="Pending requests" value="7" icon={Inbox} tone="warning" />
        <StatCard label="Earnings (MTD)" value={formatPrice(2840000)} delta="+18% vs last month" icon={Wallet} tone="accent" />
        <StatCard label="Avg. rating" value="4.8" delta="142 reviews" icon={Star} tone="warning" />
      </div>

      <div className="grid lg:grid-cols-[1fr_340px] gap-8">
        <div className="space-y-8">
          {/* Listings table */}
          <section className="rounded-2xl bg-card border border-border shadow-soft overflow-hidden">
            <div className="p-6 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">My listings</h2>
              <Button variant="hero" size="sm"><Plus className="h-4 w-4" />New listing</Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-surface text-muted-foreground">
                  <tr>
                    <th className="text-left font-semibold px-6 py-3">Property</th>
                    <th className="text-left font-semibold px-6 py-3">Price</th>
                    <th className="text-left font-semibold px-6 py-3">Status</th>
                    <th className="text-left font-semibold px-6 py-3">Views</th>
                    <th className="px-6 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {properties.slice(0, 5).map((p) => (
                    <tr key={p.id} className="border-t border-border hover:bg-secondary/40 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={p.image} alt="" className="h-10 w-10 rounded-lg object-cover" />
                          <div>
                            <p className="font-semibold leading-tight">{p.title}</p>
                            <p className="text-xs text-muted-foreground">{p.campus}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-semibold">{formatPrice(p.price)}</td>
                      <td className="px-6 py-4">
                        <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${p.available ? "bg-accent-soft text-accent-foreground" : "bg-secondary text-muted-foreground"}`}>
                          {p.available ? "Active" : "Booked"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">{Math.floor(Math.random() * 800 + 200)}</td>
                      <td className="px-6 py-4 text-right">
                        <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Earnings chart */}
          <section className="rounded-2xl bg-card border border-border p-6 shadow-soft">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-display text-lg font-bold">Earnings trend</h2>
                <p className="text-xs text-muted-foreground">Last 8 weeks</p>
              </div>
              <Button variant="ghost" size="sm">Export <ArrowUpRight className="h-4 w-4" /></Button>
            </div>
            <div className="flex items-end gap-3 h-40">
              {[40, 60, 45, 75, 65, 90, 80, 100].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full rounded-t-lg bg-gradient-primary transition-all hover:opacity-80" style={{ height: `${h}%` }} />
                  <span className="text-[10px] text-muted-foreground">W{i + 1}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right */}
        <aside className="space-y-6">
          <div className="rounded-2xl bg-card border border-border p-5 shadow-soft">
            <h3 className="font-display font-semibold mb-4">New booking requests</h3>
            <ul className="space-y-4">
              {[
                { name: "Aisha O.", prop: "Sunrise Lodge", time: "10m ago" },
                { name: "Tomiwa A.", prop: "Palm Court", time: "1h ago" },
                { name: "Halima S.", prop: "Riverside 1BR", time: "3h ago" },
              ].map((r) => (
                <li key={r.name} className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-primary-soft grid place-items-center text-primary font-semibold text-xs">{r.name[0]}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold leading-tight truncate">{r.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{r.prop} · {r.time}</p>
                  </div>
                  <Button size="sm" variant="soft">Accept</Button>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-gradient-accent p-6 text-accent-foreground shadow-mint">
            <Star className="h-5 w-5 mb-3 fill-accent-foreground" />
            <p className="font-display text-2xl font-bold">4.8 / 5</p>
            <p className="text-xs opacity-80 mt-1">Across 142 student reviews</p>
            <p className="text-xs opacity-80 mt-3">"Always responsive and the rooms match the photos exactly." — recent review</p>
          </div>
        </aside>
      </div>
    </DashboardShell>
  );
};

export default AgentDashboard;

import { DashboardShell, StatCard } from "@/components/dashboard/DashboardShell";
import { Home, ShieldCheck, ListChecks, AlertTriangle, Wallet, Users, FileBarChart, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice, properties } from "@/data/properties";

const nav = [
  { to: "/admin", label: "Overview", icon: Home },
  { to: "/admin/agents", label: "Verify agents", icon: ShieldCheck },
  { to: "/admin/listings", label: "Approve listings", icon: ListChecks },
  { to: "/admin/disputes", label: "Disputes", icon: AlertTriangle },
  { to: "/admin/payments", label: "Payments", icon: Wallet },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/reports", label: "Reports", icon: FileBarChart },
];

const AdminDashboard = () => {
  return (
    <DashboardShell title="Platform overview" subtitle="Keep HostelHub safe, fair and growing" nav={nav} badge="Admin">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatCard label="Total users" value="12,840" delta="+612 this week" icon={Users} tone="primary" />
        <StatCard label="Pending agents" value="34" icon={ShieldCheck} tone="warning" />
        <StatCard label="Open disputes" value="8" icon={AlertTriangle} tone="warning" />
        <StatCard label="Held in escrow" value={formatPrice(142_000_000)} delta="+12% MTD" icon={Wallet} tone="accent" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Agents to verify */}
        <section className="rounded-2xl bg-card border border-border shadow-soft overflow-hidden">
          <div className="p-6 border-b border-border flex items-center justify-between">
            <h2 className="font-display font-bold">Agents pending verification</h2>
            <Button variant="ghost" size="sm">View all</Button>
          </div>
          <ul>
            {[
              { name: "Adaeze Okeke", city: "Lagos", listings: 4 },
              { name: "Tunde Bakare", city: "Ota", listings: 2 },
              { name: "Femi Adelaja", city: "Ilishan", listings: 6 },
              { name: "Bisi Ade", city: "Ile-Ife", listings: 3 },
            ].map((a) => (
              <li key={a.name} className="flex items-center gap-3 px-6 py-4 border-b border-border last:border-0">
                <div className="h-10 w-10 rounded-full bg-gradient-primary grid place-items-center text-primary-foreground font-bold text-sm">{a.name[0]}</div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm">{a.name}</p>
                  <p className="text-xs text-muted-foreground">{a.city} · {a.listings} listings</p>
                </div>
                <Button size="sm" variant="ghost" className="text-destructive hover:bg-destructive/10"><X className="h-4 w-4" /></Button>
                <Button size="sm" variant="mint"><Check className="h-4 w-4" />Approve</Button>
              </li>
            ))}
          </ul>
        </section>

        {/* Disputes */}
        <section className="rounded-2xl bg-card border border-border shadow-soft overflow-hidden">
          <div className="p-6 border-b border-border flex items-center justify-between">
            <h2 className="font-display font-bold">Active disputes</h2>
            <Button variant="ghost" size="sm">View all</Button>
          </div>
          <ul>
            {[
              { id: "#DSP-2412", student: "Aisha O.", agent: "Tunde", amount: 450000, status: "Reviewing" },
              { id: "#DSP-2411", student: "David K.", agent: "Femi", amount: 220000, status: "Awaiting evidence" },
              { id: "#DSP-2409", student: "Halima S.", agent: "Bisi", amount: 600000, status: "Reviewing" },
            ].map((d) => (
              <li key={d.id} className="px-6 py-4 border-b border-border last:border-0">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <p className="font-semibold text-sm">{d.id}</p>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-warning/15 text-warning-foreground">{d.status}</span>
                </div>
                <p className="text-xs text-muted-foreground">{d.student} vs {d.agent} · {formatPrice(d.amount)}</p>
                <div className="mt-3 flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">View case</Button>
                  <Button size="sm" variant="hero" className="flex-1">Resolve</Button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Listings approval table */}
      <section className="rounded-2xl bg-card border border-border shadow-soft overflow-hidden">
        <div className="p-6 flex items-center justify-between">
          <h2 className="font-display font-bold">Listings awaiting approval</h2>
          <Button variant="ghost" size="sm">Filters</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-surface text-muted-foreground">
              <tr>
                <th className="text-left font-semibold px-6 py-3">Property</th>
                <th className="text-left font-semibold px-6 py-3">Agent</th>
                <th className="text-left font-semibold px-6 py-3">Price</th>
                <th className="text-left font-semibold px-6 py-3">Submitted</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {properties.slice(0, 4).map((p, i) => (
                <tr key={p.id} className="border-t border-border">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={p.image} className="h-10 w-10 rounded-lg object-cover" alt="" />
                      <span className="font-semibold">{p.title}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">{p.agent.name}</td>
                  <td className="px-6 py-4 font-semibold">{formatPrice(p.price)}</td>
                  <td className="px-6 py-4 text-muted-foreground">{i + 1}d ago</td>
                  <td className="px-6 py-4 text-right">
                    <div className="inline-flex gap-2">
                      <Button size="sm" variant="ghost" className="text-destructive hover:bg-destructive/10">Reject</Button>
                      <Button size="sm" variant="mint">Approve</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </DashboardShell>
  );
};

export default AdminDashboard;

import { DashboardShell, StatCard } from "@/components/dashboard/DashboardShell";
import { Home, Heart, Eye, MessageSquare, Wallet, Search, Bell, BookmarkCheck, TrendingUp, ArrowUpRight } from "lucide-react";
import { PropertyCard } from "@/components/PropertyCard";
import { properties, formatPrice } from "@/data/properties";
import { Button } from "@/components/ui/button";

const nav = [
  { to: "/student", label: "Discover", icon: Home },
  { to: "/student/saved", label: "Saved", icon: Heart },
  { to: "/student/recent", label: "Recent views", icon: Eye },
  { to: "/student/bookings", label: "Bookings", icon: BookmarkCheck },
  { to: "/student/messages", label: "Messages", icon: MessageSquare },
  { to: "/student/wallet", label: "Wallet", icon: Wallet },
];

const StudentDashboard = () => {
  return (
    <DashboardShell title="Welcome back, Aisha 👋" subtitle="Here's what's happening with your housing search" nav={nav} badge="Student">
      {/* Search */}
      <div className="rounded-2xl bg-card border border-border shadow-soft p-2 mb-8">
        <div className="grid sm:grid-cols-[1fr_auto] gap-2">
          <div className="flex items-center gap-3 px-4">
            <Search className="h-5 w-5 text-muted-foreground" />
            <input placeholder="Search hostels, campuses or amenities…" className="w-full bg-transparent py-3 text-sm focus:outline-none" />
          </div>
          <Button variant="hero">Search</Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatCard label="Saved listings" value="12" delta="+3 this week" icon={Heart} tone="primary" />
        <StatCard label="Recent views" value="34" icon={Eye} tone="primary" />
        <StatCard label="Active bookings" value="2" delta="1 awaiting confirmation" icon={BookmarkCheck} tone="accent" />
        <StatCard label="Wallet balance" value={formatPrice(125000)} icon={Wallet} tone="accent" />
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-8">
        <div className="space-y-8">
          {/* Booking status */}
          <section className="rounded-2xl bg-card border border-border p-6 shadow-soft">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-lg font-bold">Booking status</h2>
              <Button variant="ghost" size="sm">View all <ArrowUpRight className="h-4 w-4" /></Button>
            </div>
            <div className="space-y-4">
              {[
                { name: "Sunrise Lodge — Studio", status: "Awaiting inspection", color: "bg-warning/15 text-warning-foreground", progress: 60 },
                { name: "Palm Court Residences", status: "Escrow active", color: "bg-accent-soft text-accent-foreground", progress: 80 },
              ].map((b) => (
                <div key={b.name} className="rounded-xl border border-border p-4">
                  <div className="flex items-center justify-between mb-3 gap-3 flex-wrap">
                    <p className="font-semibold text-sm">{b.name}</p>
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${b.color}`}>{b.status}</span>
                  </div>
                  <div className="h-2 rounded-full bg-secondary overflow-hidden">
                    <div className="h-full bg-gradient-primary rounded-full transition-all" style={{ width: `${b.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Recommended */}
          <section>
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-lg font-bold">Recommended for you</h2>
              <Button variant="ghost" size="sm">See more</Button>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              {properties.slice(0, 4).map((p, i) => <PropertyCard key={p.id} p={p} index={i} />)}
            </div>
          </section>
        </div>

        {/* Right col */}
        <aside className="space-y-6">
          <div className="rounded-2xl bg-gradient-primary p-6 text-primary-foreground shadow-glow">
            <Wallet className="h-6 w-6 mb-3" />
            <p className="text-xs opacity-80">Wallet balance</p>
            <p className="font-display text-3xl font-bold">{formatPrice(125000)}</p>
            <p className="text-xs opacity-80 mt-1">₦450,000 in escrow</p>
            <Button variant="mint" size="sm" className="mt-4">Top up wallet</Button>
          </div>

          <div className="rounded-2xl bg-card border border-border p-5 shadow-soft">
            <div className="flex items-center gap-2 mb-4">
              <Bell className="h-4 w-4 text-primary" />
              <h3 className="font-display font-semibold">Notifications</h3>
            </div>
            <ul className="space-y-3">
              {[
                { t: "Tunde accepted your inspection", time: "2m ago", tone: "accent" },
                { t: "New listing near UNILAG", time: "1h ago", tone: "primary" },
                { t: "Refund processed: ₦80,000", time: "Yesterday", tone: "accent" },
              ].map((n, i) => (
                <li key={i} className="flex gap-3 text-sm">
                  <span className={`mt-1 h-2 w-2 rounded-full shrink-0 ${n.tone === "accent" ? "bg-accent" : "bg-primary"}`} />
                  <div>
                    <p className="leading-tight">{n.t}</p>
                    <p className="text-xs text-muted-foreground">{n.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-card border border-border p-5 shadow-soft">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="h-4 w-4 text-accent" />
              <h3 className="font-display font-semibold">Trending campuses</h3>
            </div>
            <ul className="space-y-3 text-sm">
              {["University of Lagos", "Covenant University", "OAU"].map((c, i) => (
                <li key={c} className="flex items-center justify-between">
                  <span>{c}</span>
                  <span className="text-xs font-semibold text-accent">+{12 - i * 3}%</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </DashboardShell>
  );
};

export default StudentDashboard;

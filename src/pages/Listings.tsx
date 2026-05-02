import { useMemo, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PropertyCard } from "@/components/PropertyCard";
import { properties } from "@/data/properties";
import { Search, SlidersHorizontal, MapPin } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";

const ROOM_TYPES = ["Self-contain", "Single Room", "Shared Apt", "1 Bedroom", "2 Bedroom"];

const Listings = () => {
  const [query, setQuery] = useState("");
  const [price, setPrice] = useState<number[]>([1000000]);
  const [types, setTypes] = useState<string[]>([]);
  const [verifiedOnly, setVerifiedOnly] = useState(true);

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (query && !(`${p.title} ${p.campus}`.toLowerCase().includes(query.toLowerCase()))) return false;
      if (p.price > price[0]) return false;
      if (types.length && !types.includes(p.roomType)) return false;
      if (verifiedOnly && !p.verified) return false;
      return true;
    });
  }, [query, price, types, verifiedOnly]);

  const toggleType = (t: string) =>
    setTypes((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]));

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      {/* Search header */}
      <section className="bg-gradient-hero border-b border-border">
        <div className="container py-10 md:py-14">
          <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight">Browse verified hostels</h1>
          <p className="text-muted-foreground mt-2">{filtered.length} properties matching your filters</p>
          <div className="mt-6 rounded-2xl bg-card border border-border shadow-elevated p-2 max-w-3xl">
            <div className="grid sm:grid-cols-[1fr_auto] gap-2">
              <div className="flex items-center gap-3 px-4">
                <Search className="h-5 w-5 text-muted-foreground shrink-0" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="School, campus or neighbourhood…"
                  className="w-full bg-transparent py-3 text-sm focus:outline-none placeholder:text-muted-foreground"
                />
              </div>
              <Button variant="hero" size="lg">
                <MapPin className="h-4 w-4" /> Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="container py-10 grid lg:grid-cols-[280px_1fr] gap-8">
        {/* Filters */}
        <aside className="lg:sticky lg:top-24 h-fit rounded-2xl bg-card border border-border p-6 shadow-soft">
          <div className="flex items-center gap-2 mb-5">
            <SlidersHorizontal className="h-4 w-4 text-primary" />
            <h2 className="font-display font-semibold">Filters</h2>
          </div>

          <div className="space-y-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Max price</p>
              <Slider value={price} onValueChange={setPrice} max={1000000} min={100000} step={50000} />
              <p className="text-sm font-semibold text-primary-deep mt-3">Up to ₦{price[0].toLocaleString()}</p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Room type</p>
              <div className="flex flex-wrap gap-2">
                {ROOM_TYPES.map((t) => (
                  <button
                    key={t}
                    onClick={() => toggleType(t)}
                    className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${
                      types.includes(t)
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card text-muted-foreground border-border hover:border-primary"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm font-medium">Verified only</span>
              <input
                type="checkbox"
                checked={verifiedOnly}
                onChange={(e) => setVerifiedOnly(e.target.checked)}
                className="h-5 w-5 accent-primary"
              />
            </label>

            <Button
              variant="ghost"
              className="w-full"
              onClick={() => { setQuery(""); setPrice([1000000]); setTypes([]); setVerifiedOnly(true); }}
            >
              Reset filters
            </Button>
          </div>
        </aside>

        {/* Results */}
        <div>
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card p-16 text-center">
              <p className="font-display font-semibold text-lg">No matches yet</p>
              <p className="text-sm text-muted-foreground mt-1">Try adjusting your filters or search.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map((p, i) => <PropertyCard key={p.id} p={p} index={i} />)}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Listings;

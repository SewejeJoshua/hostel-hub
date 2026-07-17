import { PropertyCard } from "@/components/PropertyCard";
import { properties } from "@/data/properties";

export const FeaturedListings = () => {
  return (
    <section className="container pb-20">
      <h2 className="text-3xl font-bold mb-6">Hostels students love</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {properties.slice(0, 6).map((p, i) => (
          <PropertyCard key={p.id} p={p} index={i} />
        ))}
      </div>
    </section>
  );
};
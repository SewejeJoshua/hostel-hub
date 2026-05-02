import { Link } from "react-router-dom";
import { MapPin, Star, ShieldCheck, Heart } from "lucide-react";
import { type Property, formatPrice } from "@/data/properties";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PropertyCard({ p, index = 0 }: { p: Property; index?: number }) {
  return (
    <article
      className="group rounded-2xl bg-card border border-border overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 animate-fade-up"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={p.image}
          alt={p.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          {p.verified && (
            <span className="inline-flex items-center gap-1 rounded-full bg-card/95 backdrop-blur px-2.5 py-1 text-[11px] font-semibold text-primary-deep shadow-soft">
              <ShieldCheck className="h-3 w-3 text-accent" />
              Verified
            </span>
          )}
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-soft",
              p.available ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
            )}
          >
            {p.available ? "Available" : "Booked"}
          </span>
        </div>
        <button
          className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-card/95 backdrop-blur shadow-soft hover:bg-card hover:scale-110 transition"
          aria-label="Save"
        >
          <Heart className="h-4 w-4" />
        </button>
      </div>

      <div className="p-5 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-semibold leading-tight line-clamp-1">{p.title}</h3>
          <div className="flex items-center gap-1 shrink-0">
            <Star className="h-3.5 w-3.5 fill-warning text-warning" />
            <span className="text-xs font-semibold">{p.rating}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" />
          <span className="truncate">{p.campus} · {p.distanceKm}km</span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[11px] font-medium px-2 py-1 rounded-full bg-primary-soft text-primary-deep">
            {p.roomType}
          </span>
          <span className="text-[11px] font-medium px-2 py-1 rounded-full bg-secondary text-muted-foreground">
            {p.agent.name.split(" ")[0]} · ⭐ {p.agent.rating}
          </span>
        </div>

        <div className="flex items-end justify-between pt-2 border-t border-border">
          <div>
            <p className="text-[11px] text-muted-foreground">per session</p>
            <p className="font-display text-lg font-bold text-primary-deep">{formatPrice(p.price)}</p>
          </div>
          <Button variant="soft" size="sm" asChild>
            <Link to={`/property/${p.id}`}>View</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}

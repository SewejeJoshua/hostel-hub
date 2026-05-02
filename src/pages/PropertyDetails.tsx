import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { properties, formatPrice } from "@/data/properties";
import { ShieldCheck, MapPin, Star, Wallet, CalendarCheck, ArrowLeft, Wifi, Zap, Droplet, Car, Lock, Sofa, ChefHat, BookOpen, CheckCircle2, MessageCircle } from "lucide-react";

const amenityIcon: Record<string, any> = {
  WiFi: Wifi, "24/7 Power": Zap, Water: Droplet, Parking: Car,
  Security: Lock, Furnished: Sofa, Kitchen: ChefHat, "Common Area": Sofa, "Study Desk": BookOpen,
};

const PropertyDetails = () => {
  const { id } = useParams();
  const property = properties.find((p) => p.id === id) ?? properties[0];
  const [activeImg, setActiveImg] = useState(0);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container py-8">
        <Button variant="ghost" size="sm" asChild className="mb-6">
          <Link to="/listings"><ArrowLeft className="h-4 w-4" />Back to listings</Link>
        </Button>

        {/* Title row */}
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              {property.verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft text-accent-foreground px-2.5 py-1 text-xs font-semibold">
                  <ShieldCheck className="h-3.5 w-3.5" /> Verified
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Star className="h-3.5 w-3.5 fill-warning text-warning" />
                <strong className="text-foreground">{property.rating}</strong> · {property.reviews} reviews
              </span>
              <span className="text-xs text-muted-foreground inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" /> {property.campus} · {property.distanceKm}km
              </span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight">{property.title}</h1>
          </div>
        </div>

        {/* Gallery */}
        <div className="grid md:grid-cols-[2fr_1fr] gap-3 mb-10">
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] md:aspect-[16/10] bg-muted">
            <img src={property.gallery[activeImg]} alt={property.title} className="w-full h-full object-cover" />
            <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-card/95 backdrop-blur px-3 py-1.5 text-xs font-semibold shadow-soft">
              ▶ Virtual tour available
            </div>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-2 gap-3">
            {property.gallery.map((g, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`rounded-xl overflow-hidden aspect-square bg-muted border-2 transition-all ${activeImg === i ? "border-primary shadow-glow" : "border-transparent hover:border-border"}`}
              >
                <img src={g} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_400px] gap-10">
          {/* Left content */}
          <div className="space-y-10">
            <section>
              <h2 className="font-display text-xl font-bold mb-3">About this property</h2>
              <p className="text-muted-foreground leading-relaxed">{property.description}</p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold mb-4">Amenities</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {property.amenities.map((a) => {
                  const Icon = amenityIcon[a] ?? CheckCircle2;
                  return (
                    <div key={a} className="flex items-center gap-3 rounded-xl bg-card border border-border p-3">
                      <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary-soft text-primary">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-sm font-medium">{a}</span>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Map */}
            <section>
              <h2 className="font-display text-xl font-bold mb-4">Location</h2>
              <div className="relative rounded-2xl overflow-hidden h-64 bg-gradient-hero border border-border">
                <div className="absolute inset-0 opacity-50" style={{
                  backgroundImage: "radial-gradient(circle at 30% 40%, hsl(var(--primary) / 0.15) 0, transparent 40%), radial-gradient(circle at 70% 60%, hsl(var(--accent) / 0.15) 0, transparent 40%)",
                }} />
                <div className="absolute inset-0 grid place-items-center">
                  <div className="text-center">
                    <div className="grid h-14 w-14 mx-auto place-items-center rounded-full bg-gradient-primary shadow-glow animate-float">
                      <MapPin className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <p className="mt-3 font-semibold">{property.campus}</p>
                    <p className="text-xs text-muted-foreground">{property.distanceKm}km from campus gate</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Agent */}
            <section className="rounded-2xl bg-card border border-border p-6 shadow-soft">
              <h2 className="font-display text-xl font-bold mb-4">Your agent</h2>
              <div className="flex items-center gap-4">
                <div className={`h-14 w-14 rounded-full ${property.agent.avatarColor} grid place-items-center text-primary-foreground font-bold text-lg shadow-soft`}>
                  {property.agent.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold">{property.agent.name}</p>
                    {property.agent.verified && <ShieldCheck className="h-4 w-4 text-accent" />}
                  </div>
                  <p className="text-xs text-muted-foreground inline-flex items-center gap-1">
                    <Star className="h-3 w-3 fill-warning text-warning" /> {property.agent.rating} · Verified agent
                  </p>
                </div>
                <Button variant="outline" size="sm"><MessageCircle className="h-4 w-4" />Chat</Button>
              </div>
            </section>

            {/* Reviews */}
            <section>
              <h2 className="font-display text-xl font-bold mb-4">Student reviews</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { n: "Ifeoma", r: 5, c: "Exactly as advertised. Power supply has been steady and the agent was very responsive." },
                  { n: "Tomiwa", r: 5, c: "Great location, very close to campus. Booked through escrow and felt 100% safe." },
                  { n: "Chuka", r: 4, c: "Clean and well kept. Wifi could be a bit faster but overall solid choice." },
                  { n: "Halima", r: 5, c: "My parents loved the verification process. Worth every Naira." },
                ].map((r, i) => (
                  <div key={i} className="rounded-2xl bg-card border border-border p-5 shadow-soft">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="h-9 w-9 rounded-full bg-primary-soft grid place-items-center text-primary font-semibold text-xs">{r.n[0]}</div>
                      <div>
                        <p className="font-semibold text-sm">{r.n}</p>
                        <div className="flex">{[...Array(r.r)].map((_, k) => <Star key={k} className="h-3 w-3 fill-warning text-warning" />)}</div>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{r.c}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sticky booking card */}
          <aside className="lg:sticky lg:top-24 h-fit space-y-4">
            <div className="rounded-2xl bg-card border border-border p-6 shadow-elevated">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-3xl font-bold text-primary-deep">{formatPrice(property.price)}</span>
                <span className="text-sm text-muted-foreground">/ session</span>
              </div>

              <div className="mt-5 rounded-xl bg-accent-soft border border-accent/20 p-4">
                <div className="flex items-start gap-3">
                  <Wallet className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm text-accent-foreground">Protected by escrow</p>
                    <p className="text-xs text-accent-foreground/80 mt-1">
                      Your payment is held safely. Released only after you confirm the room. Full refund if it doesn't match.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                <Button variant="hero" size="lg" className="w-full" asChild>
                  <Link to={`/payment?id=${property.id}`}>
                    <Wallet className="h-4 w-4" /> Pay securely
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="w-full">
                  <CalendarCheck className="h-4 w-4" /> Book inspection
                </Button>
              </div>

              <div className="mt-5 pt-5 border-t border-border space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-accent" />Free cancellation before inspection</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-accent" />Money-back guarantee</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-accent" />Agent identity verified</div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PropertyDetails;

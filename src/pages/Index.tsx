import { Link } from "react-router-dom";
import { Search, ShieldCheck, Wallet, Home, Building2, ArrowRight, Star, MapPin, Sparkles, CheckCircle2, Users, BadgeCheck } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { PropertyCard } from "@/components/PropertyCard";
import { properties, campuses } from "@/data/properties";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import heroHostel from "@/assets/hero-hostel.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute inset-0 bg-gradient-radial opacity-70 pointer-events-none" />
        <div className="container relative pt-16 pb-24 md:pt-24 md:pb-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-7 animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full bg-card border border-border px-3 py-1.5 text-xs font-semibold text-primary-deep shadow-soft">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                Trusted by 12,000+ students across Africa
              </span>
              <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-balance">
                Find <span className="text-primary">trusted</span> student housing before resumption.
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl text-balance">
                No more scams, fake agents or endless WhatsApp groups. Discover verified hostels and pay safely with escrow — only released when you confirm.
              </p>

              {/* Search */}
              <div className="rounded-2xl bg-card border border-border shadow-elevated p-2 max-w-2xl">
                <div className="grid sm:grid-cols-[1fr_auto] gap-2">
                  <div className="flex items-center gap-3 px-4">
                    <Search className="h-5 w-5 text-muted-foreground shrink-0" />
                    <input
                      placeholder="Search by school or campus…"
                      className="w-full bg-transparent py-3 text-sm focus:outline-none placeholder:text-muted-foreground"
                    />
                  </div>
                  <Button variant="hero" size="lg" asChild>
                    <Link to="/listings">
                      Search <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button variant="outline" asChild>
                  <Link to="/listings"><Home className="h-4 w-4" />Find Hostel</Link>
                </Button>
                <Button variant="ghost" asChild>
                  <Link to="/agent"><Building2 className="h-4 w-4" />List Property</Link>
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-4 text-sm">
                {[
                  { icon: ShieldCheck, text: "Verified listings" },
                  { icon: Wallet, text: "Escrow payments" },
                  { icon: Users, text: "Student approved" },
                ].map((b) => (
                  <div key={b.text} className="flex items-center gap-2 text-muted-foreground">
                    <b.icon className="h-4 w-4 text-accent" />
                    <span className="font-medium">{b.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative animate-fade-up [animation-delay:120ms]">
              <div className="relative rounded-[2rem] overflow-hidden shadow-elevated border border-border">
                <img src={heroHostel} alt="Modern student hostel building at golden hour" width={1536} height={1024} className="w-full h-[480px] lg:h-[560px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/40 via-transparent to-transparent" />
              </div>

              {/* Floating cards */}
              <div className="hidden md:flex absolute -left-6 top-10 items-center gap-3 rounded-2xl bg-card border border-border shadow-elevated p-3 pr-5 animate-float">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft">
                  <BadgeCheck className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Just verified</p>
                  <p className="font-semibold text-sm">23 new hostels today</p>
                </div>
              </div>

              <div className="hidden md:flex absolute -right-4 bottom-10 items-center gap-3 rounded-2xl bg-card border border-border shadow-elevated p-3 pr-5 animate-float [animation-delay:1.5s]">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft">
                  <Wallet className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Held in escrow</p>
                  <p className="font-semibold text-sm">₦142M protected</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-border bg-card">
        <div className="container py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { v: "12K+", l: "Students housed" },
            { v: "2,400+", l: "Verified listings" },
            { v: "₦1.2B+", l: "Secured via escrow" },
            { v: "4.9/5", l: "Student rating" },
          ].map((s) => (
            <div key={s.l}>
              <p className="font-display text-2xl md:text-3xl font-bold text-primary-deep">{s.v}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="container py-20 md:py-28">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-bold uppercase tracking-wider text-primary mb-3">How it works</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-balance">
            Move in with confidence in 3 steps
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Search, title: "Search & shortlist", desc: "Browse verified listings near your campus. Filter by price, room type, and amenities.", tone: "primary" },
            { icon: ShieldCheck, title: "Book inspection", desc: "Schedule a visit or virtual tour with the verified agent. No upfront commitments.", tone: "accent" },
            { icon: Wallet, title: "Pay with escrow", desc: "Your money is held safely. The agent only gets paid after you confirm the room.", tone: "primary" },
          ].map((s, i) => (
            <div key={s.title} className="relative rounded-2xl bg-card border border-border p-7 shadow-soft hover:shadow-card transition-all hover:-translate-y-1">
              <div className="absolute -top-3 left-7 grid h-7 w-7 place-items-center rounded-full bg-gradient-primary text-primary-foreground text-xs font-bold shadow-glow">
                {i + 1}
              </div>
              <div className={`grid h-12 w-12 place-items-center rounded-2xl ${s.tone === "accent" ? "bg-accent-soft text-accent" : "bg-primary-soft text-primary"} mb-4`}>
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED LISTINGS */}
      <section className="container pb-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-primary mb-2">Featured</p>
            <h2 className="font-display text-2xl md:text-4xl font-bold tracking-tight">Hostels students love</h2>
          </div>
          <Button variant="ghost" asChild className="hidden sm:inline-flex">
            <Link to="/listings">See all <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.slice(0, 6).map((p, i) => (
            <PropertyCard key={p.id} p={p} index={i} />
          ))}
        </div>
      </section>

      {/* POPULAR CAMPUSES */}
      <section className="bg-surface py-20 border-y border-border">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-wider text-primary mb-3">Popular campuses</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight">Find housing near your school</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {campuses.map((c) => (
              <Link
                key={c.name}
                to="/listings"
                className="group flex items-center justify-between p-5 rounded-2xl bg-card border border-border hover:border-primary hover:shadow-card transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.city} · {c.listings} listings</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container py-20 md:py-28">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-bold uppercase tracking-wider text-primary mb-3">Testimonials</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-balance">Loved by students and parents</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Aisha O.", role: "200L, UNILAG", quote: "I found my hostel from Abuja before resumption. The escrow saved me — the agent only got paid after I checked in." },
            { name: "Mr. Adeyemi", role: "Parent", quote: "As a parent paying from abroad, the verified badges and refund option gave me real peace of mind." },
            { name: "David K.", role: "Fresher, OAU", quote: "Way better than the WhatsApp groups. Clean listings, real photos, and the agent showed up on time." },
          ].map((t, i) => (
            <figure key={t.name} className="rounded-2xl bg-card border border-border p-7 shadow-soft animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, j) => <Star key={j} className="h-4 w-4 fill-warning text-warning" />)}
              </div>
              <blockquote className="text-sm leading-relaxed text-foreground">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-primary grid place-items-center text-primary-foreground font-bold text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="container pb-20">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-primary mb-3">FAQ</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">Common questions</h2>
            <p className="text-muted-foreground mt-4 text-sm">Everything you need to know about renting safely on HostelHub.</p>
          </div>
          <Accordion type="single" collapsible className="rounded-2xl bg-card border border-border px-6">
            {[
              { q: "How does escrow protect my payment?", a: "When you pay, your money is held by HostelHub — not the agent. We only release funds once you confirm the room matches the listing. If anything is wrong, you can request a refund." },
              { q: "How do you verify listings?", a: "Every property is physically inspected by our team. We verify ownership documents, take real photos, and confirm the agent's identity before approval." },
              { q: "Can I book without visiting first?", a: "Yes. You can book a virtual tour or send a representative. Escrow ensures you can still cancel and refund if it doesn't match." },
              { q: "What happens if I have a dispute?", a: "Open a dispute from your dashboard. Our team reviews evidence from both sides within 48 hours and holds the funds until resolved." },
              { q: "Is there a fee for students?", a: "Searching and booking inspections is free. We only charge a small service fee on successful bookings to keep the platform safe." },
            ].map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-border last:border-0">
                <AccordionTrigger className="text-left font-semibold hover:no-underline">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="container pb-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-primary p-10 md:p-16 text-center shadow-elevated">
          <div className="absolute inset-0 bg-gradient-radial opacity-30" />
          <div className="relative">
            <CheckCircle2 className="h-10 w-10 text-primary-foreground mx-auto mb-4" />
            <h2 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground tracking-tight text-balance">
              Your next home is one verified listing away.
            </h2>
            <p className="text-primary-foreground/80 mt-4 max-w-xl mx-auto">
              Join thousands of students moving in with peace of mind this session.
            </p>
            <div className="flex flex-wrap gap-3 justify-center mt-7">
              <Button variant="mint" size="lg" asChild>
                <Link to="/listings">Find a hostel</Link>
              </Button>
              <Button size="lg" className="bg-card text-primary-deep hover:bg-card/90" asChild>
                <Link to="/agent">List your property</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;

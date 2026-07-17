import { Link } from "react-router-dom";
import {
  Search,
  ShieldCheck,
  Wallet,
  Home,
  Building2,
  Sparkles,
  Users,
  BadgeCheck,
  MapPin, // ✅ FIXED: was missing
} from "lucide-react";

import { Button } from "@/components/ui/button";
import heroHostel from "@/assets/hero-hostel.jpg";
import { SCHOOLS } from "../_shared/Brand";

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-hero">
      <div className="absolute inset-0 bg-gradient-radial opacity-70 pointer-events-none" />

      <div className="container relative pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* TEXT */}
          <div className="space-y-7 animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full bg-card border border-border px-3 py-1.5 text-xs font-semibold text-primary-deep shadow-soft">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              Trusted by 12,000+ students across Africa
            </span>

            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
              Find <span className="text-primary">trusted</span> student housing before resumption.
            </h1>

            <p className="text-lg text-muted-foreground max-w-xl">
              No more scams, fake agents or endless WhatsApp groups. Discover verified hostels with escrow protection.
            </p>

         
            {/* SEARCH */}
<div className="w-full max-w-4xl rounded-3xl bg-white/95 backdrop-blur-xl border border-gray-200 shadow-2xl p-3 lg:p-4">

  <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-3 items-center">

    {/* School */}
    <div className="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-gray-50 hover:bg-white hover:border-blue-500 transition-all duration-300 px-4 py-3">

      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
        <MapPin size={22} />
      </div>

      <div className="flex-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
          School / Campus
        </p>

        <select
          className="w-full bg-transparent text-gray-900 font-semibold outline-none cursor-pointer text-xs"
        >
          <option value="">Select University</option>

          {SCHOOLS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
    </div>

    {/* Room Type */}
    <div className="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-gray-50 hover:bg-white hover:border-blue-500 transition-all duration-300 px-4 py-3">

      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
        <BadgeCheck size={22} />
      </div>

      <div className="flex-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
          Room Type
        </p>

        <select
          className="w-full bg-transparent text-gray-900 font-semibold outline-none cursor-pointer text-xs"
        >
          <option value="">Any Room</option>
          <option value="1">Single Room</option>
          <option value="2">2 in a Room</option>
          <option value="3">3+ in a Room</option>
        </select>
      </div>
    </div>

    {/* Search */}
    <Button
      className="h-[72px] rounded-2xl px-8 text-base font-bold bg-blue-600 hover:bg-blue-700 transition-all duration-300 hover:scale-[1.02] shadow-lg"
    >
      <Search className="mr-2 h-5 w-5" />
      Search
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
                  <span>{b.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-up">
            <div className="rounded-[2rem] overflow-hidden shadow-elevated border border-border">
              <img src={heroHostel} className="w-full h-[480px] object-cover" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
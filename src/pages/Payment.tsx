import { Link, useSearchParams } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { properties, formatPrice } from "@/data/properties";
import { ShieldCheck, Lock, CheckCircle2, ArrowLeft, CreditCard, Wallet, Banknote, Info } from "lucide-react";
import { useState } from "react";

const Payment = () => {
  const [params] = useSearchParams();
  const property = properties.find((p) => p.id === params.get("id")) ?? properties[0];
  const [method, setMethod] = useState<"card" | "transfer" | "wallet">("card");
  const [paid, setPaid] = useState(false);

  const fee = Math.round(property.price * 0.025);
  const total = property.price + fee;

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <div className="container py-10">
        <Button variant="ghost" size="sm" asChild className="mb-6">
          <Link to={`/property/${property.id}`}><ArrowLeft className="h-4 w-4" />Back</Link>
        </Button>

        {paid ? (
          <div className="max-w-xl mx-auto rounded-3xl bg-card border border-border p-10 shadow-elevated text-center animate-fade-up">
            <div className="grid h-16 w-16 mx-auto place-items-center rounded-full bg-gradient-accent shadow-mint mb-5">
              <CheckCircle2 className="h-8 w-8 text-accent-foreground" />
            </div>
            <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight">Payment held in escrow</h1>
            <p className="text-muted-foreground mt-3">
              {formatPrice(total)} is now secured by HostelHub. The agent will only receive the funds after you confirm the room.
            </p>
            <div className="mt-6 rounded-2xl bg-accent-soft border border-accent/20 p-5 text-left">
              <p className="text-xs uppercase tracking-wider font-bold text-accent-foreground mb-2">What happens next</p>
              <ol className="space-y-2 text-sm text-accent-foreground/90 list-decimal pl-5">
                <li>Schedule your inspection or move-in</li>
                <li>Confirm the room matches the listing</li>
                <li>Funds released to agent — or refund if rejected</li>
              </ol>
            </div>
            <div className="flex gap-3 mt-7 justify-center">
              <Button variant="hero" asChild><Link to="/student">Go to dashboard</Link></Button>
              <Button variant="outline" onClick={() => setPaid(false)}>Pay another</Button>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[1fr_400px] gap-10 max-w-6xl mx-auto">
            {/* Form */}
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight">Secure escrow payment</h1>
                <p className="text-muted-foreground mt-2 max-w-lg">
                  Your money is held by HostelHub and only released after you confirm the room.
                </p>
              </div>

              {/* Escrow steps */}
              <div className="rounded-2xl bg-card border border-border p-6 shadow-soft">
                <p className="text-xs font-bold uppercase tracking-wider text-primary mb-4">How escrow works</p>
                <div className="grid sm:grid-cols-3 gap-4">
                  {[
                    { i: Wallet, t: "1. You pay", d: "Funds held by HostelHub" },
                    { i: ShieldCheck, t: "2. You confirm", d: "Inspect & approve room" },
                    { i: Banknote, t: "3. Agent paid", d: "Or full refund if rejected" },
                  ].map((s) => (
                    <div key={s.t} className="rounded-xl bg-surface border border-border p-4">
                      <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary-soft text-primary mb-3">
                        <s.i className="h-4 w-4" />
                      </span>
                      <p className="font-semibold text-sm">{s.t}</p>
                      <p className="text-xs text-muted-foreground mt-1">{s.d}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Methods */}
              <div className="rounded-2xl bg-card border border-border p-6 shadow-soft">
                <h2 className="font-display font-bold mb-4">Payment method</h2>
                <div className="grid sm:grid-cols-3 gap-3 mb-6">
                  {[
                    { id: "card", label: "Card", icon: CreditCard },
                    { id: "transfer", label: "Bank transfer", icon: Banknote },
                    { id: "wallet", label: "Wallet", icon: Wallet },
                  ].map((m) => {
                    const active = method === m.id;
                    return (
                      <button
                        key={m.id}
                        onClick={() => setMethod(m.id as any)}
                        className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                          active ? "border-primary bg-primary-soft" : "border-border bg-card hover:border-primary/40"
                        }`}
                      >
                        <m.icon className={`h-5 w-5 ${active ? "text-primary" : "text-muted-foreground"}`} />
                        <span className="font-semibold text-sm">{m.label}</span>
                      </button>
                    );
                  })}
                </div>

                {method === "card" && (
                  <div className="space-y-4">
                    <Field label="Card number" placeholder="4242 4242 4242 4242" />
                    <div className="grid grid-cols-2 gap-4">
                      <Field label="Expiry" placeholder="MM / YY" />
                      <Field label="CVC" placeholder="123" />
                    </div>
                    <Field label="Cardholder name" placeholder="Aisha Olamide" />
                  </div>
                )}
                {method === "transfer" && (
                  <div className="rounded-xl bg-surface border border-border p-5 text-sm">
                    <p className="text-muted-foreground mb-3">Transfer to this dedicated escrow account:</p>
                    <p className="font-display font-bold text-lg">HostelHub Escrow</p>
                    <p className="font-mono">0098 7654 321 · Providus Bank</p>
                    <p className="text-xs text-muted-foreground mt-2">Reference auto-attaches to your booking.</p>
                  </div>
                )}
                {method === "wallet" && (
                  <div className="rounded-xl bg-gradient-primary p-5 text-primary-foreground">
                    <p className="text-xs opacity-80">Wallet balance</p>
                    <p className="font-display text-2xl font-bold">{formatPrice(125000)}</p>
                    <p className="text-xs opacity-80 mt-2">Insufficient balance — top up or choose another method.</p>
                  </div>
                )}
              </div>

              <div className="flex items-start gap-3 text-xs text-muted-foreground rounded-xl bg-card border border-border p-4">
                <Info className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                By proceeding, you agree to HostelHub's escrow terms. Funds are protected for up to 7 days post-inspection.
              </div>
            </div>

            {/* Summary */}
            <aside className="lg:sticky lg:top-24 h-fit">
              <div className="rounded-2xl bg-card border border-border p-6 shadow-elevated">
                <div className="flex gap-3 pb-5 border-b border-border">
                  <img src={property.image} alt="" className="h-16 w-16 rounded-xl object-cover" />
                  <div>
                    <p className="font-semibold leading-tight">{property.title}</p>
                    <p className="text-xs text-muted-foreground">{property.campus}</p>
                    <span className="inline-flex items-center gap-1 mt-1.5 text-[11px] font-semibold text-accent">
                      <ShieldCheck className="h-3 w-3" /> Verified
                    </span>
                  </div>
                </div>

                <div className="space-y-3 py-5 border-b border-border text-sm">
                  <Row label="Rent (1 session)" value={formatPrice(property.price)} />
                  <Row label="Service fee (2.5%)" value={formatPrice(fee)} />
                  <Row label="Refund policy" value="Full refund" valueClass="text-accent font-semibold" />
                </div>

                <div className="flex items-center justify-between py-5">
                  <span className="font-display text-sm font-semibold">Total to escrow</span>
                  <span className="font-display text-2xl font-bold text-primary-deep">{formatPrice(total)}</span>
                </div>

                <Button variant="hero" size="lg" className="w-full" onClick={() => setPaid(true)}>
                  <Lock className="h-4 w-4" /> Pay {formatPrice(total)}
                </Button>

                <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                  <Lock className="h-3 w-3" /> Encrypted · PCI-DSS compliant
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

const Field = ({ label, placeholder }: { label: string; placeholder: string }) => (
  <label className="block">
    <span className="text-xs font-semibold text-muted-foreground">{label}</span>
    <input
      placeholder={placeholder}
      className="mt-1.5 w-full px-4 py-3 rounded-xl bg-surface border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
    />
  </label>
);

const Row = ({ label, value, valueClass = "" }: { label: string; value: string; valueClass?: string }) => (
  <div className="flex justify-between">
    <span className="text-muted-foreground">{label}</span>
    <span className={valueClass || "font-semibold"}>{value}</span>
  </div>
);

export default Payment;

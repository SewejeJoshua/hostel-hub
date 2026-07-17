import { Search, ShieldCheck, Wallet } from "lucide-react";

export const HowItWorks = () => {
  const steps = [
    {
      icon: Search,
      title: "Search & shortlist",
      desc: "Browse verified listings near your campus.",
    },
    {
      icon: ShieldCheck,
      title: "Book inspection",
      desc: "Schedule a visit or virtual tour.",
    },
    {
      icon: Wallet,
      title: "Pay with escrow",
      desc: "Funds are released after confirmation.",
    },
  ];

  return (
    <section className="container py-20">
      <h2 className="text-center text-4xl font-bold mb-12">How it works</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {steps.map((s, i) => (
          <div key={s.title} className="p-6 bg-card border rounded-2xl">
            <s.icon className="h-6 w-6 mb-3 text-primary" />
            <h3 className="font-semibold">{s.title}</h3>
            <p className="text-sm text-muted-foreground">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
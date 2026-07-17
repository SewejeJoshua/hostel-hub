import { Star } from "lucide-react";

export const Testimonials = () => {
  const data = [
    {
      name: "Aisha O.",
      role: "200L, UNILAG",
      quote: "Escrow saved me from scams.",
    },
    {
      name: "Mr. Adeyemi",
      role: "Parent",
      quote: "Very safe for overseas payments.",
    },
    {
      name: "David K.",
      role: "Fresher",
      quote: "Clean listings and real photos.",
    },
  ];

  return (
    <section className="container py-20">
      <h2 className="text-3xl font-bold text-center mb-10">Testimonials</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {data.map((t) => (
          <div key={t.name} className="p-6 border rounded-2xl bg-card">
            <div className="flex gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 text-yellow-500 fill-yellow-500" />
              ))}
            </div>
            <p className="text-sm">“{t.quote}”</p>
            <div className="mt-4 text-sm font-semibold">{t.name}</div>
            <div className="text-xs text-muted-foreground">{t.role}</div>
          </div>
        ))}
      </div>
    </section>
  );
};
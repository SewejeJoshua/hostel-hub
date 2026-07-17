export const TrustStrip = () => {
  const stats = [
    { v: "12K+", l: "Students housed" },
    { v: "2,400+", l: "Verified listings" },
    { v: "₦1.2B+", l: "Secured via escrow" },
    { v: "4.9/5", l: "Student rating" },
  ];

  return (
    <section className="border-y border-border bg-card">
      <div className="container py-8 grid grid-cols-2 md:grid-cols-4 text-center">
        {stats.map((s) => (
          <div key={s.l}>
            <p className="font-display text-2xl font-bold text-primary-deep">{s.v}</p>
            <p className="text-xs text-muted-foreground">{s.l}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
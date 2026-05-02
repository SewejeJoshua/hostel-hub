import { Link } from "react-router-dom";
import { Building2, Twitter, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface mt-20">
      <div className="container py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary shadow-glow">
                <Building2 className="h-5 w-5 text-primary-foreground" />
              </span>
              <span className="font-display text-lg font-bold">HostelHub</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm">
              The trusted way to find verified student accommodation across Africa. Pay safely with escrow, move in with confidence.
            </p>
            <div className="flex gap-3 pt-2">
              {[Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-full bg-card border border-border hover:border-primary hover:text-primary transition-colors"
                  aria-label="social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {[
            { title: "Product", items: ["Find Hostel", "List Property", "How it works", "Safety"] },
            { title: "Company", items: ["About", "Careers", "Press", "Blog"] },
            { title: "Support", items: ["Help center", "Contact", "Trust & Safety", "Disputes"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-semibold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-3">
                {col.items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col md:flex-row gap-4 items-center justify-between">
          <p className="text-xs text-muted-foreground">© 2026 HostelHub. Built for African students.</p>
          <div className="flex gap-6 text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

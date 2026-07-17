import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import { campuses } from "@/data/properties";

export const PopularCampuses = () => {
  return (
    <section className="bg-surface py-20">
      <div className="container">
        <h2 className="text-3xl font-bold text-center mb-10">
          Find housing near your school
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          {campuses.map((c) => (
            <Link
              key={c.name}
              to="/listings"
              className="flex justify-between p-5 bg-card border rounded-2xl"
            >
              <div className="flex gap-3">
                <MapPin />
                <div>
                  <p className="font-semibold">{c.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {c.city} · {c.listings} listings
                  </p>
                </div>
              </div>
              <ArrowRight />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
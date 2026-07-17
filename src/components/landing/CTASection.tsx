import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export const CTASection = () => {
  return (
    <section className="container pb-24">
      <div className="bg-gradient-primary text-white p-12 rounded-3xl text-center">
        <h2 className="text-4xl font-bold">
          Your next home is one verified listing away.
        </h2>

        <div className="flex gap-3 justify-center mt-6">
          <Button asChild>
            <Link to="/listings">Find Hostel</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/agent">List Property</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
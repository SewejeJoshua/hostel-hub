import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

export const FAQSection = () => {
  const faqs = [
    { q: "What is escrow?", a: "Money is held until you confirm the room." },
    { q: "Are listings verified?", a: "Yes, all are physically inspected." },
  ];

  return (
    <section className="container pb-20">
      <h2 className="text-3xl font-bold mb-6">FAQ</h2>

      <Accordion type="single" collapsible>
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`item-${i}`}>
            <AccordionTrigger>{f.q}</AccordionTrigger>
            <AccordionContent>{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
};
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "How do I make a reservation?",
    a: "You can make a reservation by calling us at +252619222204, or by visiting our location at KM4, Mogadishu. We're happy to assist you with booking the perfect room or event space.",
  },
  {
    q: "What are the check-in and check-out times?",
    a: "Check-in is at 2:00 PM and check-out is at 12:00 PM. Early check-in and late check-out can be arranged upon request, subject to availability.",
  },
  {
    q: "Do you offer airport transportation?",
    a: "Yes, we provide complimentary luxury airport pickup and drop-off services for all our guests. Simply inform us of your flight details when booking.",
  },
  {
    q: "Is parking available?",
    a: "Yes, we offer complimentary secure parking for all guests with 24/7 surveillance and security.",
  },
  {
    q: "Do you accommodate events and conferences?",
    a: "Absolutely! We have state-of-the-art conference rooms and event halls suitable for business meetings, weddings, and special celebrations. Contact us for customized event planning.",
  },
  {
    q: "What dining options are available?",
    a: "Our on-site restaurant serves a variety of authentic Somali dishes and international cuisine. Room service is available 24/7 for your convenience.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="py-24 md:py-32 bg-secondary">
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary tracking-[0.3em] uppercase text-sm mb-4 font-body">
            FAQ
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            Frequently Asked <span className="text-gradient-gold italic">Questions</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border border-border rounded-sm px-6 bg-card"
              >
                <AccordionTrigger className="text-left font-display text-base hover:text-primary transition-colors py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-body text-sm leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;

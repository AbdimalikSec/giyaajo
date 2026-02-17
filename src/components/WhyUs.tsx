import { motion } from "framer-motion";
import { Award, Heart, MapPin, Clock } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "5-Star Excellence",
    description: "Consistently rated 5 stars by our guests for exceptional service and hospitality.",
  },
  {
    icon: MapPin,
    title: "Prime Location",
    description: "Strategically located in KM4, the commercial heart of Mogadishu with easy access to everything.",
  },
  {
    icon: Heart,
    title: "Somali Hospitality",
    description: "Experience genuine warmth and care rooted in rich Somali cultural traditions.",
  },
  {
    icon: Clock,
    title: "Always Available",
    description: "Our dedicated team is at your service around the clock, ensuring your every need is met.",
  },
];

const WhyUs = () => {
  return (
    <section id="why-us" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative element */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary tracking-[0.3em] uppercase text-sm mb-4 font-body">
            Why Choose Us
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            The Giyaajo <span className="text-gradient-gold italic">Difference</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="flex gap-5 p-6"
            >
              <div className="flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                <reason.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-display font-semibold mb-2">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;

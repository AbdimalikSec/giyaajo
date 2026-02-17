import { motion } from "framer-motion";
import { Building2, Utensils, Car, Wifi, Shield, Users } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Luxury Rooms & Suites",
    description: "Elegantly furnished rooms with modern amenities, premium bedding, and stunning city views.",
  },
  {
    icon: Utensils,
    title: "Fine Dining",
    description: "Exquisite Somali and international cuisine prepared by world-class chefs in our signature restaurant.",
  },
  {
    icon: Users,
    title: "Conference & Events",
    description: "State-of-the-art meeting rooms and event spaces for business conferences, weddings, and celebrations.",
  },
  {
    icon: Car,
    title: "Airport Transfers",
    description: "Complimentary luxury airport pickup and drop-off services for a seamless travel experience.",
  },
  {
    icon: Wifi,
    title: "High-Speed Connectivity",
    description: "Enterprise-grade WiFi throughout the property, keeping you connected at all times.",
  },
  {
    icon: Shield,
    title: "24/7 Security",
    description: "Round-the-clock professional security ensuring your complete safety and peace of mind.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 md:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary tracking-[0.3em] uppercase text-sm mb-4 font-body">
            Our Services
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            Crafted for Your <span className="text-gradient-gold italic">Comfort</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group p-8 rounded-sm bg-card border border-border hover:border-primary/30 transition-all duration-500"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-sm bg-primary/10 text-primary mb-6 group-hover:bg-gradient-gold group-hover:text-primary-foreground transition-all duration-500">
                <service.icon className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

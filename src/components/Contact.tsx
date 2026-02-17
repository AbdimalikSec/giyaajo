import { motion } from "framer-motion";
import { Phone, MapPin, Clock, Mail } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary tracking-[0.3em] uppercase text-sm mb-4 font-body">
            Get In Touch
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            We'd Love to <span className="text-gradient-gold italic">Hear From You</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="flex items-start gap-5">
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-semibold mb-1">Call Us</h3>
                <a href="tel:+252619222204" className="text-muted-foreground font-body hover:text-primary transition-colors">
                  +252 619 222 204
                </a>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-semibold mb-1">Location</h3>
                <p className="text-muted-foreground font-body">KM4, Mogadishu, Somalia</p>
                <p className="text-sm text-muted-foreground/70 font-body mt-1">
                  Plus Code: 28J6+Q9 Mogadishu
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-semibold mb-1">Hours</h3>
                <p className="text-muted-foreground font-body">24 hours / 7 days a week</p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-semibold mb-1">WhatsApp</h3>
                <a
                  href="https://wa.me/252619222204"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground font-body hover:text-primary transition-colors"
                >
                  Chat with us on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-5 py-4 bg-card border border-border rounded-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
              <div>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-5 py-4 bg-card border border-border rounded-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
              <div>
                <textarea
                  rows={4}
                  placeholder="Your Message"
                  className="w-full px-5 py-4 bg-card border border-border rounded-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors resize-none"
                />
              </div>
              <a
                href="https://wa.me/252619222204"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 px-8 py-4 bg-gradient-gold text-primary-foreground font-body font-semibold tracking-wide rounded-sm hover:opacity-90 transition-opacity shadow-gold"
              >
                Send via WhatsApp
              </a>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

import { motion } from "framer-motion";
import aboutImg from "@/assets/about-building.jpg";

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <img
                src={aboutImg}
                alt="Giyaajo Business Center building"
                className="rounded-sm w-full aspect-[4/5] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-gradient-gold p-6 rounded-sm">
                <p className="text-3xl font-display font-bold text-primary-foreground">5★</p>
                <p className="text-sm text-primary-foreground/80 font-body">Rated</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-primary tracking-[0.3em] uppercase text-sm mb-4 font-body">
              About Us
            </p>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 leading-tight">
              A Legacy of <span className="text-gradient-gold italic">Excellence</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 font-body">
              Giyaajo Business Center stands as Mogadishu's premier destination for
              discerning guests and business professionals. Located in the vibrant
              KM4 district, we offer world-class amenities paired with warm Somali
              hospitality.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8 font-body">
              Our commitment to excellence has earned us a prestigious 5-star
              rating, reflecting our dedication to providing an unforgettable
              experience for every guest who walks through our doors.
            </p>
            <div className="grid grid-cols-3 gap-6">
              {[
                { number: "5★", label: "Rating" },
                { number: "24/7", label: "Service" },
                { number: "100+", label: "Rooms" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl md:text-3xl font-display font-bold text-primary">
                    {stat.number}
                  </p>
                  <p className="text-sm text-muted-foreground font-body mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

import { Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-display font-bold text-gradient-gold">Giyaajo</h3>
            <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Business Center</p>
          </div>

          <div className="flex items-center gap-8 text-sm text-muted-foreground font-body">
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" /> KM4, Mogadishu
            </span>
            <a href="tel:+252619222204" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Phone className="w-4 h-4 text-primary" /> +252 619 222 204
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground font-body">
            © {new Date().getFullYear()} Giyaajo Business Center. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

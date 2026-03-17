import { Phone, MapPin, Mail, Clock, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-secondary text-secondary-foreground">
    <div className="container mx-auto py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Company Info */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img
              src="https://res.cloudinary.com/dsddldquo/image/upload/v1773748216/z1sh4gmyltn6avpp9c6z.png"
              alt="MV Fluid Logo"
              className="h-10 w-auto"
            />
          </div>
          <p className="text-secondary-foreground/70 leading-relaxed text-sm">
            Manufacturing high-performance hydraulic cylinders, power packs, and precision fittings for heavy industry in Ahmedabad.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold uppercase tracking-wider text-sm mb-4 text-white">Quick Links</h4>
          <div className="flex flex-col gap-2">
            {["Home", "About", "Services", "Gallery", "Contact"].map((item) => (
              <Link
                key={item}
                to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm hover:translate-x-1 duration-200 inline-block"
              >
                → {item}
              </Link>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-bold uppercase tracking-wider text-sm mb-4 text-white">Services</h4>
          <div className="flex flex-col gap-2">
            {["Hydraulic Cylinders", "Power Packs", "Hydraulic Fittings", "Custom Engineering"].map((service) => (
              <a
                key={service}
                href="/services"
                className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm hover:translate-x-1 duration-200 inline-block"
              >
                → {service}
              </a>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-bold uppercase tracking-wider text-sm mb-4 text-white">Contact</h4>
          <div className="flex flex-col gap-3 text-sm text-secondary-foreground/70">
            <a href="tel:+917874032700" className="flex items-center gap-2 hover:text-primary transition-colors group">
              <Phone size={16} className="group-hover:scale-110 transition-transform" /> +91 78740 32700
            </a>
            <a href="https://wa.me/917874032700" className="flex items-center gap-2 hover:text-primary transition-colors group">
              <MessageCircle size={16} className="group-hover:scale-110 transition-transform" /> WhatsApp
            </a>
            <a href="mailto:info@mvfluid.com" className="flex items-center gap-2 hover:text-primary transition-colors group">
              <Mail size={16} className="group-hover:scale-110 transition-transform" /> info@mvfluid.com
            </a>
            <div className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0" />
              <span>B/41, Asudev Industrial Estate, Kathwada GIDC, Ahmedabad</span>
            </div>
            <div className="flex items-start gap-2 pt-2">
              <Clock size={16} className="mt-0.5 shrink-0" />
              <span>Mon – Sat: 9:00 AM – 7:00 PM</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-secondary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4 pt-8">
        <p className="text-sm text-secondary-foreground/50">
          © {new Date().getFullYear()} MV Fluid. All rights reserved. | Owner: Jayesh Patel
        </p>
        <div className="flex gap-6">
          <a href="https://wa.me/917874032700" target="_blank" rel="noopener noreferrer" className="text-secondary-foreground/50 hover:text-primary transition-colors">
            <MessageCircle size={18} />
          </a>
          <a href="tel:+917874032700" className="text-secondary-foreground/50 hover:text-primary transition-colors">
            <Phone size={18} />
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;

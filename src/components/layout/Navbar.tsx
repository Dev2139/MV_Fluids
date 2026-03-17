import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 w-full bg-card/95 backdrop-blur-md shadow-subtle border-b border-border">
      <div className="container mx-auto h-16 flex items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <img
            src="https://res.cloudinary.com/dsddldquo/image/upload/v1773748216/z1sh4gmyltn6avpp9c6z.png"
            alt="MV Fluid Logo"
            className="h-10 w-auto"
          />
        </Link>

        <div className="hidden md:flex gap-8 text-sm font-semibold uppercase tracking-wider">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              className={`transition-colors duration-150 hover:text-primary relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-primary after:transition-all after:duration-300 ${
                location.pathname === item.path
                  ? "text-primary after:w-full"
                  : "text-foreground after:w-0 hover:after:w-full"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="tel:+917874032700"
            className="bg-primary text-primary-foreground px-4 py-2 text-sm font-bold flex items-center gap-2 hover:bg-secondary hover:text-secondary-foreground transition-all duration-150 rounded"
          >
            <Phone size={16} />
            <span className="hidden sm:inline">CALL NOW</span>
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 text-foreground hover:bg-muted rounded transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-card border-t border-border animate-in fade-in slide-in-from-top-2">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              onClick={() => setOpen(false)}
              className={`block px-4 py-3 text-sm font-semibold uppercase tracking-wider border-b border-border transition-colors hover:bg-muted ${
                location.pathname === item.path ? "text-primary bg-muted/50" : "text-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;

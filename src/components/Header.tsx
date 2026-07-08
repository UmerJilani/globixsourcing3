import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/globixsourcin2.png";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const links = [
    { label: "Home", to: "/" },
    { label: "Services", to: "/contact" },
    { label: "Contact", to: "/contact" },
    { label: "Plans", to: "/Plans" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-primary shadow-lg">
      <div className="flex items-center justify-between py-4 px-6">

        {/* Logo */}
        <Link to="/" className="flex items-center ml-4 md:ml-16 h-12 md:h-16 lg:h-20">
  <img
    src={logo}
    alt="Globix Sourcing"
    className="max-h-full w-auto object-contain"
  />
</Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`text-lg font-semibold transition-all duration-300 hover:scale-110 hover:text-accent ${
                location.pathname === l.to
                  ? "text-accent"
                  : "text-primary-foreground/80"
              }`}
            >
              {l.label}
            </Link>
          ))}

          <Link to="/contact">
            <Button className="text-lg px-6 py-3 bg-green-500 text-white hover:bg-transparent hover:text-white border border-transparent hover:border-white transition-all duration-300 font-semibold">
              Get A Quote
            </Button>
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-primary-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <nav className="md:hidden bg-primary border-t border-primary-foreground/10 pb-4">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setMobileOpen(false)}
              className="block px-6 py-3 text-lg text-primary-foreground/80 hover:text-accent transition-colors"
            >
              {l.label}
            </Link>
          ))}

          <div className="px-6 pt-2">
            <Link to="/contact" onClick={() => setMobileOpen(false)}>
              <Button className="w-full text-lg py-3 bg-green-500 text-black hover:bg-transparent hover:text-white border border-transparent hover:border-white transition-colors font-semibold">
                Get A Quote
              </Button>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;

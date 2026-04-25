import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "../utils/cn";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Home", path: "/" },
    { name: "Menu", path: "/menu" },
    { name: "Reservations", path: "/reservations" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav 
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled || location.pathname !== "/"
          ? "bg-black shadow-md py-2" 
          : "bg-transparent py-4"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20 relative">
          
          {/* Logo */}
          <div className="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 flex items-center">
            <Link to="/" className="flex items-center">
              <img 
                src="/assets/images.jpg" 
                alt="Cafe Hawaii Logo" 
                className="h-12 md:h-16 w-auto object-contain rounded-full" 
              />
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex flex-1 justify-end items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-base font-medium transition-colors hover:text-[#D4AF37]",
                  location.pathname === link.path ? "text-[#D4AF37]" : "text-white"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/reservations"
              className="bg-[#D4AF37] hover:bg-[#b5952f] text-black px-6 py-2.5 rounded-full font-bold transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Book Table
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden absolute left-0">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-[#D4AF37] p-2 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-gray-800">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block px-3 py-3 rounded-md text-base font-medium text-center",
                  location.pathname === link.path
                    ? "bg-[#D4AF37]/10 text-[#D4AF37]"
                    : "text-white hover:bg-gray-800 hover:text-[#D4AF37]"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/reservations"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center mt-4 bg-[#D4AF37] hover:bg-[#b5952f] text-black px-6 py-3 rounded-full font-bold transition-all"
            >
              Book Table
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

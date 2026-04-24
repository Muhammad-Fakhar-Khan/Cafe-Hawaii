import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Bird } from "lucide-react";
import { cn } from "../utils/cn";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: "Home", path: "/" },
    { name: "Menu", path: "/menu" },
    { name: "Reservations", path: "/reservations" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-tropical-green/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <Bird className="h-8 w-8 text-tropical-green" />
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-tropical-green to-tropical-orange">
                Cafe Hawaii
              </span>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-lg font-medium transition-colors hover:text-tropical-orange",
                  location.pathname === link.path ? "text-tropical-green" : "text-tropical-wood-dark"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/reservations"
              className="bg-tropical-orange hover:bg-tropical-orange-dark text-white px-6 py-2 rounded-full font-medium transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Book Table
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-tropical-wood-dark hover:text-tropical-green p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-tropical-green/20">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block px-3 py-2 rounded-md text-base font-medium",
                  location.pathname === link.path
                    ? "bg-tropical-green/10 text-tropical-green"
                    : "text-tropical-wood-dark hover:bg-tropical-orange/10 hover:text-tropical-orange"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

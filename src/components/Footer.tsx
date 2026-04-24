import { Link } from "react-router-dom";
import { Bird, MapPin, Phone, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-tropical-wood-dark text-white pt-16 pb-8 border-t-4 border-tropical-orange">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <Bird className="h-8 w-8 text-tropical-orange" />
              <span className="text-2xl font-bold text-white">
                Cafe Hawaii
              </span>
            </Link>
            <p className="text-tropical-wood-light">
              Experience the vibrant taste of Hawaii right in the heart of Karachi. Home of the famous live birds and aesthetic ambiance.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-tropical-orange transition-colors">
                <Globe className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-tropical-green-light">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/menu" className="hover:text-tropical-orange transition-colors">Our Menu</Link>
              </li>
              <li>
                <Link to="/reservations" className="hover:text-tropical-orange transition-colors">Book a Table</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-tropical-orange transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-tropical-green-light">Find Us</h3>
            <div className="flex items-start space-x-3 text-tropical-wood-light">
              <MapPin className="h-5 w-5 mt-1 shrink-0 text-tropical-orange" />
              <p>Block 4, Gulshan-e-Iqbal,<br />Karachi, Pakistan</p>
            </div>
            <div className="flex items-center space-x-3 text-tropical-wood-light">
              <Phone className="h-5 w-5 shrink-0 text-tropical-orange" />
              <p>+92 300 1234567</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-tropical-wood text-center text-tropical-wood-light text-sm">
          <p>&copy; {new Date().getFullYear()} Cafe Hawaii. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

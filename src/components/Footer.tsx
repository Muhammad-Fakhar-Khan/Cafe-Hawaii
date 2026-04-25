import { Link } from "react-router-dom";
import { Bird, MapPin, Phone, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-8 border-t-4 border-[#D4AF37]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center">
              <img 
                src="/assets/images.jpg" 
                alt="Cafe Hawaii Logo" 
                className="h-16 w-auto object-contain rounded-full" 
              />
            </Link>
            <p className="text-gray-400">
              Experience the vibrant taste of Hawaii right in the heart of Karachi. Home of the famous live birds and aesthetic ambiance.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-[#D4AF37] transition-colors">
                <Globe className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-[#D4AF37]">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/menu" className="text-gray-400 hover:text-[#D4AF37] transition-colors">Our Menu</Link>
              </li>
              <li>
                <Link to="/reservations" className="text-gray-400 hover:text-[#D4AF37] transition-colors">Book a Table</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-[#D4AF37] transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-[#D4AF37]">Find Us</h3>
            <div className="flex items-start space-x-3 text-gray-400">
              <MapPin className="h-5 w-5 mt-1 shrink-0 text-[#D4AF37]" />
              <p>Block 4, Gulshan-e-Iqbal,<br />Karachi, Pakistan</p>
            </div>
            <div className="flex items-center space-x-3 text-gray-400">
              <Phone className="h-5 w-5 shrink-0 text-[#D4AF37]" />
              <p>+92 300 1234567</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Cafe Hawaii. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

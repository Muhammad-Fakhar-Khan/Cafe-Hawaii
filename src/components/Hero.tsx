import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image Placeholder */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1544025801-44755a5e3077?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")' }}
      >
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Taste the <span className="text-transparent bg-clip-text bg-gradient-to-r from-tropical-green-light to-tropical-orange">Tropics</span>
            <br />
            in Karachi
          </motion.h1>

          <motion.p 
            className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Experience exotic flavors, vibrant ambiance, and our famous live birds right in the heart of Gulshan-e-Iqbal.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
          >
            <Link
              to="/reservations"
              className="group relative inline-flex items-center gap-2 px-8 py-4 bg-tropical-orange hover:bg-tropical-orange-dark text-white rounded-full text-lg font-semibold overflow-hidden transition-all shadow-[0_0_20px_rgba(234,88,12,0.4)] hover:shadow-[0_0_30px_rgba(234,88,12,0.6)] hover:-translate-y-1"
            >
              <span>Book a Table</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/menu"
              className="inline-flex items-center px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-full text-lg font-semibold transition-all border border-white/20 hover:border-white/40"
            >
              View Menu
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative leaf/glow overlay */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-tropical-wood-dark to-transparent opacity-80" />
    </div>
  );
}

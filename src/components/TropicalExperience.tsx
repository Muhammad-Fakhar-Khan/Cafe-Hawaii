import { motion } from "framer-motion";

export default function TropicalExperience() {
  return (
    <section className="py-24 bg-tropical-wood-dark text-white relative overflow-hidden">
      {/* Aesthetic glowing background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-tropical-green opacity-20 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-tropical-orange opacity-20 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              A True <span className="text-tropical-green-light">Tropical</span> Escape
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              Step into Cafe Hawaii and leave the bustling city of Karachi behind. Our aesthetic lighting creates a warm, sunset-like ambiance that instantly relaxes your senses. 
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              What truly sets us apart is our aviary experience. Dine in the company of our beautiful, vibrant live parrots and cockatoos that bring the spirit of the Hawaiian islands to life.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="border-l-2 border-tropical-orange pl-4">
                <h3 className="text-3xl font-bold text-white mb-1">Live</h3>
                <p className="text-tropical-orange-light font-medium">Exotic Birds</p>
              </div>
              <div className="border-l-2 border-tropical-green pl-4">
                <h3 className="text-3xl font-bold text-white mb-1">Aesthetic</h3>
                <p className="text-tropical-green-light font-medium">Lighting & Vibes</p>
              </div>
            </div>
          </motion.div>

          {/* Image Grid / Scrollytelling visual */}
          <div className="grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 pt-12"
            >
              <img 
                src="https://images.unsplash.com/photo-1552728089-5710d32087d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Colorful Parrot" 
                className="w-full h-64 object-cover rounded-2xl shadow-lg glow-tropical"
              />
              <img 
                src="https://images.unsplash.com/photo-1560624052-449f50f0fd8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Aesthetic Lighting" 
                className="w-full h-48 object-cover rounded-2xl shadow-lg"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-4"
            >
              <img 
                src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Restaurant Interior" 
                className="w-full h-48 object-cover rounded-2xl shadow-lg glow-orange"
              />
              <img 
                src="https://images.unsplash.com/photo-1497215848135-e51fbc10b91e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Cockatoo" 
                className="w-full h-64 object-cover rounded-2xl shadow-lg"
              />
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}

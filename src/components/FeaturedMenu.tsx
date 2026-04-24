import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutGrid, UtensilsCrossed, Pizza, Fish, Coffee } from "lucide-react";

// Types for our categories and products
type Category = "All" | "Burgers" | "Pasta" | "Seafood" | "Drinks";

const categories: { name: Category; icon: React.ReactNode }[] = [
  { name: "All", icon: <LayoutGrid className="w-6 h-6" /> },
  { name: "Burgers", icon: <UtensilsCrossed className="w-6 h-6" /> },
  { name: "Pasta", icon: <Pizza className="w-6 h-6" /> },
  { name: "Seafood", icon: <Fish className="w-6 h-6" /> },
  { name: "Drinks", icon: <Coffee className="w-6 h-6" /> },
];

const featuredProducts = [
  {
    id: 1,
    name: "Dynamite Chicken",
    description: "Crispy chicken tossed in spicy tangy sauce.",
    price: "Rs. 1250",
    category: "Burgers", // Just putting in categories for demo filtering
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Tamarind Fish",
    description: "Pan-seared catch of the day with tamarind reduction.",
    price: "Rs. 1800",
    category: "Seafood",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Hawaiian Beef Burger",
    description: "Juicy beef patty topped with grilled pineapple & cheddar.",
    price: "Rs. 950",
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Penne Arrabiata",
    description: "Spicy tomato sauce over al dente penne pasta.",
    price: "Rs. 1100",
    category: "Pasta",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "Blue Lagoon Mocktail",
    description: "Refreshing blend of blue curacao and fizzy soda.",
    price: "Rs. 450",
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Grilled Salmon",
    description: "Fresh salmon fillet with tropical salsa.",
    price: "Rs. 2200",
    category: "Seafood",
    image: "https://images.unsplash.com/photo-1485921325833-c519f76c4927?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

export default function FeaturedMenu() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All") return featuredProducts;
    return featuredProducts.filter(product => product.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Category Grid Section */}
        <div className="mb-16">
          <h2 className="text-center text-xl md:text-2xl font-bold text-gray-400 uppercase tracking-widest mb-8">
            Browse by Category
          </h2>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl transition-all duration-300 w-24 h-24 md:w-32 md:h-32 border-2 ${
                  activeCategory === cat.name 
                    ? "border-tropical-orange bg-tropical-orange/5 text-tropical-orange shadow-lg scale-105" 
                    : "border-gray-100 bg-white text-gray-500 hover:border-tropical-green/30 hover:text-tropical-green"
                }`}
              >
                <div className="mb-2">{cat.icon}</div>
                <span className="text-sm md:text-base font-semibold">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Chef's Recommendations Section */}
        <div>
          <div className="flex items-end justify-between mb-8 border-b border-gray-100 pb-4">
            <h2 className="text-3xl md:text-4xl font-bold text-tropical-wood-dark">
              Chef's <span className="text-tropical-green">Recommendations</span>
            </h2>
            <span className="text-gray-500 font-medium hidden sm:block">
              {filteredProducts.length} Items Found
            </span>
          </div>

          <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            <AnimatePresence>
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={product.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100 flex flex-col"
                >
                  <div className="relative h-40 md:h-56 overflow-hidden bg-gray-50">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full font-bold text-sm md:text-base text-tropical-wood-dark shadow-sm">
                      {product.price}
                    </div>
                  </div>
                  
                  <div className="p-4 md:p-5 flex flex-col flex-grow">
                    <h3 className="text-lg md:text-xl font-bold text-tropical-wood-dark mb-1 line-clamp-1 group-hover:text-tropical-orange transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-gray-500 text-xs md:text-sm line-clamp-2 mb-4 flex-grow">
                      {product.description}
                    </p>
                    
                    <button className="w-full py-2.5 md:py-3 bg-tropical-green/10 hover:bg-tropical-green text-tropical-green hover:text-white rounded-xl text-sm md:text-base font-semibold transition-all">
                      Quick View
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-20 text-gray-500">
              <p className="text-xl">No items available in this category.</p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";

const categories = ["All", "Appetizers", "Main Course", "Pasta", "Burgers", "Drinks"];

const menuItems = [
  {
    id: 1,
    name: "Crispy Coconut Shrimp",
    description: "Jumbo shrimp coated in crispy coconut flakes, served with sweet chili dip.",
    price: "Rs. 1400",
    category: "Appetizers",
    image: "https://images.unsplash.com/photo-1559742811-822873691df8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Dynamite Chicken",
    description: "Crispy chicken tossed in our signature spicy tangy sauce.",
    price: "Rs. 1250",
    category: "Appetizers",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Tamarind Fish",
    description: "Pan-seared catch of the day glazed with sweet and sour tamarind reduction.",
    price: "Rs. 1800",
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Pineapple Fried Rice",
    description: "Classic Thai-style fried rice with shrimp, chicken, and fresh pineapple chunks.",
    price: "Rs. 1350",
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "Penne Arrabiata",
    description: "Spicy tomato sauce over al dente penne pasta, topped with fresh parmesan.",
    price: "Rs. 1100",
    category: "Pasta",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Hawaiian Beef Burger",
    description: "Juicy beef patty topped with grilled pineapple, cheddar, and BBQ sauce.",
    price: "Rs. 950",
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 7,
    name: "Aloha Chicken Burger",
    description: "Crispy fried chicken breast, tropical slaw, and spicy mayo.",
    price: "Rs. 850",
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1513185158878-8d8c2a2a3da3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8,
    name: "Blue Lagoon Mocktail",
    description: "Refreshing blend of blue curacao, lemon juice, and fizzy soda.",
    price: "Rs. 450",
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 9,
    name: "Tropical Sunset Smoothie",
    description: "Mango, strawberry, and passionfruit blended to perfection.",
    price: "Rs. 550",
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  }
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMenu = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory = activeCategory === "All" || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#fafaf9] pt-24 pb-24">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-tropical-wood-dark mb-4"
        >
          Our <span className="text-tropical-green">Menu</span>
        </motion.h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Explore our wide range of exotic dishes prepared fresh everyday.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  activeCategory === category
                    ? "bg-tropical-green text-white shadow-md shadow-tropical-green/30"
                    : "bg-white text-gray-600 hover:bg-gray-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-200 focus:outline-none focus:border-tropical-orange focus:ring-2 focus:ring-tropical-orange/20 shadow-sm transition-all"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          </div>
        </div>

        {/* Menu Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredMenu.length > 0 ? (
              filteredMenu.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={item.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full font-bold text-tropical-orange shadow-sm">
                      {item.price}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="text-sm font-semibold text-tropical-green mb-2 tracking-wider uppercase">
                      {item.category}
                    </div>
                    <h3 className="text-xl font-bold text-tropical-wood-dark mb-2">
                      {item.name}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-20 text-center text-gray-500">
                <p className="text-xl">No dishes found matching your search.</p>
                <button 
                  onClick={() => setSearchQuery("")}
                  className="mt-4 text-tropical-orange underline"
                >
                  Clear search
                </button>
              </div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

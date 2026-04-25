import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";

// Grouped menu data
const menuData = [
  {
    category: "Signature Main Course",
    id: "main-course",
    items: [
      {
        id: 1,
        name: "Dynamite Chicken",
        description: "Crispy chicken tossed in spicy tangy sauce.",
        price: "Rs. 1250",
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 2,
        name: "Hawaiian Beef Burger",
        description: "Juicy beef patty topped with grilled pineapple & cheddar.",
        price: "Rs. 950",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
    ]
  },
  {
    category: "Pasta & Noodles",
    id: "pasta",
    items: [
      {
        id: 4,
        name: "Penne Arrabiata",
        description: "Spicy tomato sauce over al dente penne pasta.",
        price: "Rs. 1100",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
    ]
  },
  {
    category: "Seafood Specials",
    id: "seafood",
    items: [
      {
        id: 3,
        name: "Tamarind Fish",
        description: "Pan-seared catch of the day with tamarind reduction.",
        price: "Rs. 1800",
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 6,
        name: "Grilled Salmon",
        description: "Fresh salmon fillet with tropical salsa.",
        price: "Rs. 2200",
        image: "https://images.unsplash.com/photo-1485921325833-c519f76c4927?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    category: "Beverages & Mocktails",
    id: "beverages",
    items: [
      {
        id: 5,
        name: "Blue Lagoon Mocktail",
        description: "Refreshing blend of blue curacao and fizzy soda.",
        price: "Rs. 450",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
    ]
  }
];

export default function FeaturedMenu() {
  const [activeTab, setActiveTab] = useState(menuData[0].id);

  useEffect(() => {
    const handleScroll = () => {
      const sections = menuData.map(c => document.getElementById(c.id));
      const scrollPosition = window.scrollY + 100; // offset for sticky header

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveTab(section.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-white pb-20">
      {/* Sticky Navigation */}
      <div className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-4 md:space-x-8 overflow-x-auto py-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {menuData.map((category) => (
              <button
                key={category.id}
                onClick={() => scrollToSection(category.id)}
                className={`whitespace-nowrap px-5 py-2 rounded-full text-sm md:text-base font-semibold transition-colors ${
                  activeTab === category.id
                    ? "bg-tropical-wood-dark text-white shadow-md"
                    : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                }`}
              >
                {category.category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Food Feed */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-16">
        {menuData.map((section) => (
          <div key={section.id} id={section.id} className="scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-bold text-tropical-wood-dark mb-6">
              {section.category}
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {section.items.map((product) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group flex flex-col"
                >
                  <div className="relative aspect-square overflow-hidden bg-gray-50">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  
                  <div className="p-4 md:p-5 flex flex-col flex-grow">
                    <h3 className="font-[Montserrat] font-bold text-base md:text-lg text-tropical-wood-dark mb-1 leading-tight line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-gray-500 text-xs md:text-sm line-clamp-1 mb-4 flex-grow">
                      {product.description}
                    </p>
                    
                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-tropical-orange font-bold text-base md:text-lg">
                        {product.price}
                      </span>
                      <button className="bg-tropical-orange/10 text-tropical-orange p-2 rounded-full hover:bg-tropical-orange hover:text-white transition-colors">
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

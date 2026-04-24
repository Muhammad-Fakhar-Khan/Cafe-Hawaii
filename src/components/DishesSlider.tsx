import { motion } from "framer-motion";

const dishes = [
  {
    id: 1,
    name: "Dynamite Chicken",
    description: "Crispy chicken tossed in our signature spicy tangy sauce, served in a carved pineapple.",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    price: "Rs. 1250",
  },
  {
    id: 2,
    name: "Tamarind Fish",
    description: "Pan-seared catch of the day glazed with a rich, sweet and sour tamarind reduction.",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    price: "Rs. 1800",
  },
  {
    id: 3,
    name: "Hawaiian Beef Burger",
    description: "Juicy beef patty topped with grilled pineapple, cheddar, and our house tropical BBQ sauce.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    price: "Rs. 950",
  }
];

export default function DishesSlider() {
  return (
    <section className="py-24 bg-[#fafaf9] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-tropical-wood-dark mb-4"
          >
            Signature <span className="text-tropical-orange">Delights</span>
          </motion.h2>
          <p className="text-lg text-tropical-wood-light max-w-2xl mx-auto">
            Discover our chef's masterpieces, blending exotic Hawaiian flavors with local Karachi preferences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dishes.map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={dish.image} 
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full font-bold text-tropical-green">
                  {dish.price}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-tropical-wood-dark mb-3 group-hover:text-tropical-orange transition-colors">
                  {dish.name}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {dish.description}
                </p>
                <button className="text-tropical-orange font-semibold hover:text-tropical-orange-dark inline-flex items-center gap-2">
                  Order Now <span className="text-xl">→</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

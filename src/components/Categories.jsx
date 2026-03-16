import React from 'react';
import { motion } from 'framer-motion';
import { FaGlassMartiniAlt, FaBlender, FaAppleAlt, FaTree } from 'react-icons/fa';

const Categories = () => {
  const categories = [
    {
      id: 1,
      name: "Fruit Juices",
      icon: <FaGlassMartiniAlt />,
      color: "bg-orange-100 text-[var(--secondary-orange)]",
      desc: "Fresh squeezed goodness"
    },
    {
      id: 2,
      name: "Milk Shakes",
      icon: <FaBlender />,
      color: "bg-pink-100 text-pink-500",
      desc: "Thick & creamy delight"
    },
    {
      id: 3,
      name: "Fruit Salads",
      icon: <FaAppleAlt />,
      color: "bg-red-100 text-red-500",
      desc: "Healthy vitamin bowl"
    },
    {
      id: 4,
      name: "Coconut Items",
      icon: <FaTree />,
      color: "bg-green-100 text-[var(--primary-green)]",
      desc: "Pure natural hydration"
    }
  ];

  return (
    <section className="py-20 px-4 md:px-6 bg-[var(--bg-light)]">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--dark-text)] mb-4">Explore Our Menu</h2>
          <div className="h-1 w-20 bg-[var(--primary-green)] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white rounded-3xl p-6 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-[0_10px_30px_rgba(56,176,0,0.15)] cursor-pointer transition-all border border-transparent hover:border-[var(--primary-green-light)]"
            >
              <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center text-3xl md:text-4xl mb-4 ${cat.color}`}>
                {cat.icon}
              </div>
              <h3 className="text-lg md:text-xl font-bold text-[var(--dark-text)] mb-2">{cat.name}</h3>
              <p className="text-gray-500 text-sm hidden md:block">{cat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;

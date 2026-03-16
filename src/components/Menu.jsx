import React from 'react';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import ProductCard from './ProductCard';
import { Link } from 'react-router-dom';

const Menu = ({ addToCart }) => {
  // Get top 8 featured items from different categories
  const featuredProducts = [
    products.find(p => p.name === "Watermelon Juice"),
    products.find(p => p.name === "Strawberry Milkshake"),
    products.find(p => p.name === "Tropical Fruit Bowl"),
    products.find(p => p.name === "Tender Coconut Shake"),
    products.find(p => p.name === "Mango Juice"),
    products.find(p => p.name === "Oreo Milkshake"),
    products.find(p => p.name === "Seasonal Fruit Mix"),
    products.find(p => p.name === "Coconut Ice Cream"),
  ].filter(Boolean); // Remove any undefined in case names missmatch

  return (
    <section id="menu" className="py-20 px-4 md:px-6 bg-[#f9fafb]">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-[var(--dark-text)] mb-4">Our Top Picks</h2>
            <div className="h-1 w-20 bg-[var(--primary-green)] rounded-full"></div>
            <p className="text-gray-500 mt-4 max-w-xl">
              Freshly prepared with love. Choose from our most loved beverages and healthy treats designed to keep you refreshed.
            </p>
          </div>
          <Link 
            to="/menu" 
            className="hidden md:inline-flex items-center text-[var(--primary-green)] font-bold hover:text-[var(--primary-green-dark)] transition-colors group mt-6 md:mt-0"
          >
            See Full Menu 
            <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <ProductCard product={product} onAdd={addToCart} />
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <Link 
            to="/menu" 
            className="inline-block bg-[var(--primary-green)] text-white font-bold py-3 px-8 rounded-full shadow-md"
          >
            See Full Menu
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Menu;

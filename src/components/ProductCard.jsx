import React from 'react';
import { motion } from 'framer-motion';
import { FaShoppingCart, FaStar } from 'react-icons/fa';

const ProductCard = ({ product, onAdd }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-gray-100 group flex flex-col h-full"
    >
      <div className="relative overflow-hidden h-56 w-full bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-[var(--dark-text)] px-3 py-1 rounded-full text-sm font-bold shadow-sm">
          {product.category}
        </div>
      </div>
      
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-[var(--dark-text)] group-hover:text-[var(--primary-green)] transition-colors">
              {product.name}
            </h3>
          </div>
          <div className="flex gap-1 text-[var(--accent-yellow)] text-sm mb-4">
            <FaStar /><FaStar /><FaStar /><FaStar /><FaStar className="text-gray-300" />
            <span className="text-gray-400 text-xs ml-1">(4.8)</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-auto">
          <span className="text-2xl font-extrabold text-[#1b4332]">
            ₹{product.price}
          </span>
          <button 
            onClick={() => onAdd(product)}
            className="w-10 h-10 rounded-full bg-[var(--bg-light)] text-[var(--primary-green)] hover:bg-[var(--primary-green)] hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm"
            aria-label={`Add ${product.name} to cart`}
          >
            <FaShoppingCart className="text-lg" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;

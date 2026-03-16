import React from 'react';
import { motion } from 'framer-motion';

const Offers = () => {
  return (
    <section id="offers" className="py-20 px-4 md:px-6 bg-white overflow-hidden">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold text-[#1b4332] mb-4"
          >
            Special <span className="text-[var(--secondary-orange)]">Offers</span>
          </motion.h2>
          <div className="h-1 w-24 bg-[var(--primary-green)] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Offer 1 */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            whileHover={{ scale: 1.02 }}
            className="rounded-3xl overflow-hidden relative shadow-xl h-64 md:h-80 flex items-center"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary-green)] to-[var(--primary-green-light)] z-0"></div>
            <div 
              className="absolute inset-0 opacity-40 mix-blend-overlay bg-cover bg-center z-0"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1613478223719-2ab802602423?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')" }}
            ></div>
            
            <div className="relative z-10 p-8 md:p-12 w-full max-w-[60%]">
              <span className="bg-white text-[var(--primary-green-dark)] font-bold px-4 py-1 rounded-full text-sm mb-4 inline-block">
                Limited Time
              </span>
              <h3 className="text-3xl md:text-4xl font-black text-white mb-2 leading-tight">
                Buy 1 Get 1 <br/> Free Juice
              </h3>
              <p className="text-white/90 mb-6">On all fresh fruit juices every weekend!</p>
              <button className="bg-[var(--secondary-orange)] hover:bg-[#ff8f00] text-white font-bold py-2 px-6 rounded-full transition-colors shadow-md">
                Claim Now
              </button>
            </div>
          </motion.div>

          {/* Offer 2 */}
          <div className="flex flex-col gap-8 h-64 md:h-80">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ scale: 1.02 }}
              className="rounded-3xl overflow-hidden relative shadow-lg h-full flex items-center bg-[var(--secondary-orange)]"
            >
              <div 
                className="absolute inset-0 opacity-30 mix-blend-overlay bg-cover bg-center z-0"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1550828520-4cb496926fc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')" }}
              ></div>
              <div className="relative z-10 p-6 md:p-8">
                <h3 className="text-2xl font-black text-white mb-1">Summer Special</h3>
                <p className="text-white/90 font-medium mb-3">20% OFF on all Smoothies</p>
                <span className="text-xs font-bold bg-white text-[var(--secondary-orange)] px-3 py-1 rounded-full uppercase tracking-wider">Code: SUMMER20</span>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
              className="rounded-3xl overflow-hidden relative shadow-lg h-full flex items-center bg-[#fdfffc] border border-gray-100"
            >
              <div 
                className="absolute right-0 top-0 bottom-0 w-1/2 opacity-80 bg-cover bg-left z-0"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522039553444-23961b7fcf5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')" }}
              ></div>
              <div className="relative z-10 p-6 md:p-8 w-1/2 bg-gradient-to-r from-white via-white to-transparent h-full flex flex-col justify-center">
                <h3 className="text-2xl font-black text-[#1b4332] mb-1">Coconut Health</h3>
                <p className="text-gray-600 mb-3 text-sm">Natural hydration kit</p>
                <div className="text-[var(--primary-green)] font-extrabold text-xl">₹150 <span className="text-sm text-gray-400 line-through">₹200</span></div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Offers;

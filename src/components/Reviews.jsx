import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';

const Reviews = () => {
  const reviews = [
    {
      id: 1,
      name: "Sarah Jenkins",
      text: "Best fresh juices in town! Highly recommend the Watermelon Juice on a hot day.",
      rating: 5,
      role: "Local Guide"
    },
    {
      id: 2,
      name: "Michael Chen",
      text: "Loved the coconut shakes! They taste extremely natural and the tender coconut bits are amazing.",
      rating: 5,
      role: "Food Blogger"
    },
    {
      id: 3,
      name: "Priya Sharma",
      text: "Healthy and delicious drinks. I visit Juco Foods every morning after my workout.",
      rating: 4,
      role: "Fitness Enthusiast"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  return (
    <section className="py-20 px-4 md:px-6 bg-[var(--primary-green-dark)] relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--accent-yellow)] opacity-5 rounded-full translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">What Our Customers Say</h2>
          <div className="h-1 w-20 bg-[var(--accent-yellow)] mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto relative h-[300px] flex justify-center items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="absolute w-full px-4"
            >
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 text-center border border-white/20 shadow-2xl relative">
                <FaQuoteLeft className="text-4xl text-[var(--accent-yellow)] opacity-50 absolute top-8 left-8" />
                
                <div className="flex justify-center gap-1 text-[var(--accent-yellow)] text-xl mb-6">
                  {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
                
                <p className="text-xl md:text-3xl font-medium text-white mb-8 leading-relaxed italic">
                  "{reviews[currentIndex].text}"
                </p>
                
                <div>
                  <h4 className="text-lg font-bold text-[var(--accent-yellow)]">{reviews[currentIndex].name}</h4>
                  <p className="text-white/70 text-sm">{reviews[currentIndex].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center gap-3 mt-8">
          {reviews.map((_, index) => (
             <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'bg-[var(--accent-yellow)] w-8' : 'bg-white/30'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;

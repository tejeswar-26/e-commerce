import React from 'react';
import { motion } from 'framer-motion';
import { FaLeaf, FaBolt, FaHeartbeat } from 'react-icons/fa';

const About = () => {
  const features = [
    {
      icon: <FaLeaf className="text-4xl text-[var(--primary-green)]" />,
      title: "100% Natural",
      desc: "Made from carefully selected fresh fruits and organic tender coconut without artificial preservatives."
    },
    {
      icon: <FaHeartbeat className="text-4xl text-[var(--secondary-orange)]" />,
      title: "Healthy Choice",
      desc: "Packed with essential vitamins, minerals and hydration to keep you active all day long."
    },
    {
      icon: <FaBolt className="text-4xl text-[var(--accent-yellow)]" />,
      title: "Freshly Made",
      desc: "Every order is prepared freshly right in front of you to ensure maximum taste and nutrition."
    }
  ];

  return (
    <section id="about" className="py-20 px-4 md:px-6 relative bg-white">
      <div className="container mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl font-extrabold text-[var(--dark-text)] mb-6">About <span className="text-[var(--primary-green)]">Juco Foods</span></h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Juco Foods is a healthy beverage shop offering fresh fruit juices, delicious milkshakes, fruit salads, and natural coconut products prepared with high-quality ingredients. We believe in serving the taste of nature in every drop.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="bg-[var(--bg-light)] rounded-2xl p-8 text-center shadow-lg border border-gray-100 hover:shadow-xl transition-all"
            >
              <div className="w-20 h-20 mx-auto bg-white rounded-full flex items-center justify-center shadow-md mb-6 hover:rotate-12 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-[var(--dark-text)] mb-4">{feature.title}</h3>
              <p className="text-gray-600">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

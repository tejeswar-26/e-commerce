import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 md:px-6 bg-[var(--bg-light)]">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#1b4332] mb-4">Get In Touch</h2>
          <div className="h-1 w-20 bg-[var(--primary-green)] mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
            We'd love to hear from you! Visit our shop for a fresh drink or send us a message below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
          
          {/* Contact Info & Map */}
          <div className="p-8 md:p-12 bg-[#1b4332] text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            
            <h3 className="text-3xl font-bold mb-8 relative z-10 text-[var(--accent-yellow)]">Contact Information</h3>
            
            <div className="space-y-6 relative z-10 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                  <FaMapMarkerAlt className="text-xl text-[var(--primary-green-light)]" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Shop Address</h4>
                  <p className="text-gray-300">123 Fresh Avenue, Food District<br/>City, ST 12345</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                  <FaPhoneAlt className="text-xl text-[var(--primary-green-light)]" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Phone Number</h4>
                  <p className="text-gray-300">+1 (234) 567-890<br/>+1 (234) 567-891</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                  <FaEnvelope className="text-xl text-[var(--primary-green-light)]" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email Address</h4>
                  <p className="text-gray-300">hello@jucofoods.com</p>
                </div>
              </div>
            </div>

            {/* Google Map Placeholder */}
            <div className="w-full h-48 rounded-xl overflow-hidden bg-gray-200 relative z-10 group cursor-pointer border-2 border-white/20">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300 flex items-center justify-center">
                <span className="bg-white text-[var(--dark-text)] font-bold px-4 py-2 rounded-lg shadow-md group-hover:opacity-0 transition-opacity">View on Google Maps</span>
              </div>
              {/* Actual Google Map iframe would go here */}
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Map Location" className="w-full h-full object-cover grayscale opacity-80" />
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-8 md:p-12">
            <h3 className="text-3xl font-bold mb-8 text-[var(--dark-text)]">Send a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="w-full px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[var(--primary-green)] focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com" 
                  className="w-full px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[var(--primary-green)] focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                <textarea 
                  rows="4" 
                  placeholder="How can we help you?" 
                  className="w-full px-5 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[var(--primary-green)] focus:border-transparent transition-all"
                ></textarea>
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit" 
                className="w-full bg-[var(--primary-green)] hover:bg-[var(--primary-green-dark)] text-white font-bold py-4 rounded-xl shadow-[0_4px_14px_0_rgba(56,176,0,0.39)] transition-all text-lg"
              >
                Send Message
              </motion.button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;

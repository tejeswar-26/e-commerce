import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter, FaPhone, FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#1b4332] text-[var(--coconut-white)] pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand */}
        <div className="space-y-4">
          <div className="text-3xl font-bold text-white flex items-center gap-2">
            <span className="bg-[var(--primary-green-light)] text-white rounded-full w-10 h-10 flex items-center justify-center">J</span>
            Juco<span className="text-[var(--secondary-orange)]">Foods</span>
          </div>
          <p className="text-gray-300">
            Fresh Juices • Healthy Shakes • Natural Coconut Products
          </p>
          <div className="flex gap-4 pt-2">
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--primary-green)] transition-colors">
              <FaFacebook className="text-xl" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--primary-green)] transition-colors">
              <FaInstagram className="text-xl" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--primary-green)] transition-colors">
              <FaTwitter className="text-xl" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-[var(--accent-yellow)]">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-[var(--primary-green-light)] transition-colors">Home</a></li>
            <li><a href="/menu" className="hover:text-[var(--primary-green-light)] transition-colors">Menu</a></li>
            <li><a href="/#about" className="hover:text-[var(--primary-green-light)] transition-colors">About Us</a></li>
            <li><a href="/#offers" className="hover:text-[var(--primary-green-light)] transition-colors">Special Offers</a></li>
            <li><a href="/#contact" className="hover:text-[var(--primary-green-light)] transition-colors">Contact</a></li>
          </ul>
        </div>

        {/* Opening Hours */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-[var(--accent-yellow)]">Opening Hours</h3>
          <ul className="space-y-2 text-gray-300">
            <li className="flex justify-between border-b border-white/10 pb-2">
              <span>Monday - Friday</span>
              <span>8:00 AM - 10:00 PM</span>
            </li>
            <li className="flex justify-between border-b border-white/10 py-2">
              <span>Saturday</span>
              <span>9:00 AM - 11:00 PM</span>
            </li>
            <li className="flex justify-between py-2 text-[var(--secondary-orange)]">
              <span>Sunday</span>
              <span>9:00 AM - 9:00 PM</span>
            </li>
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-[var(--accent-yellow)]">Contact Us</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <FaMapMarkerAlt className="mt-1 text-[var(--primary-green-light)]" />
              <span>123 Fresh Avenue, Food District, City, 12345</span>
            </li>
            <li className="flex items-center gap-3">
              <FaPhone className="text-[var(--primary-green-light)]" />
              <span>+1 (234) 567-890</span>
            </li>
            <li className="flex items-center gap-3">
              <FaEnvelope className="text-[var(--primary-green-light)]" />
              <span>hello@jucofoods.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-white/10 text-center text-gray-400">
        <p>&copy; {new Date().getFullYear()} Juco Foods. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

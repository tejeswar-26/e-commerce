import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaShoppingCart, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = ({ cartItemCount }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Offers', path: '/#offers' },
    { name: 'About', path: '/#about' },
    { name: 'Contact', path: '/#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'glass-effect shadow-md py-3' : 'bg-transparent py-5'
      } ${location.pathname !== '/' ? 'bg-white shadow-md py-3' : ''}`}
    >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl md:text-3xl font-bold text-[var(--primary-green)] flex items-center gap-2">
          <span className="bg-[var(--primary-green-light)] text-white rounded-full w-10 h-10 flex items-center justify-center">J</span>
          Juco
          <span className="text-[var(--secondary-orange)]">Foods</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 font-medium">
          {navLinks.map((link, index) => (
            link.path.startsWith('/#') ? (
              <a 
                key={index} 
                href={link.path}
                className="hover:text-[var(--primary-green)] transition-colors"
              >
                {link.name}
              </a>
            ) : (
              <Link 
                key={index}
                to={link.path} 
                className={`hover:text-[var(--primary-green)] transition-colors ${
                  location.pathname === link.path ? 'text-[var(--primary-green)] font-semibold' : ''
                }`}
              >
                {link.name}
              </Link>
            )
          ))}
        </div>

        {/* Cart & Mobile Toggle */}
        <div className="flex items-center gap-6">
          <Link to="/cart" className="relative text-[var(--dark-text)] hover:text-[var(--primary-green)] transition-colors">
            <FaShoppingCart className="text-2xl" />
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[var(--secondary-orange)] text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-bounce">
                {cartItemCount}
              </span>
            )}
          </Link>
          
          <button 
            className="md:hidden text-2xl focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t py-4 px-6 flex flex-col gap-4 animate-fadeIn">
          {navLinks.map((link, index) => (
            link.path.startsWith('/#') ? (
              <a 
                key={index} 
                href={link.path}
                className="text-lg py-2 border-b"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ) : (
              <Link 
                key={index} 
                to={link.path} 
                className={`text-lg py-2 border-b ${
                  location.pathname === link.path ? 'text-[var(--primary-green)] font-bold' : ''
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            )
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;

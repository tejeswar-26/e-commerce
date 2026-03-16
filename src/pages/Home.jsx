import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Categories from '../components/Categories';
import Menu from '../components/Menu';
import Offers from '../components/Offers';
import Reviews from '../components/Reviews';
import Contact from '../components/Contact';

const Home = ({ addToCart }) => {
  useEffect(() => {
    // Scroll to section logic if hash is present
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <About />
      <Categories />
      <Menu addToCart={addToCart} />
      <Offers />
      <Reviews />
      <Contact />
    </div>
  );
};

export default Home;

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaTrash, FaMinus, FaPlus, FaArrowLeft, FaShoppingCart } from 'react-icons/fa';

const CartPage = ({ cartItems, removeFromCart, updateQuantity, cartTotal }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#f8f9fa] min-h-screen py-12 px-4 md:px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-center gap-4 mb-8">
          <Link to="/menu" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-600 hover:text-[var(--primary-green)] shadow-sm transition-colors">
            <FaArrowLeft />
          </Link>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#1b4332]">Your <span className="text-[var(--primary-green)]">Cart</span></h1>
        </div>

        {cartItems.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl p-12 text-center shadow-sm max-w-2xl mx-auto mt-12"
          >
            <div className="w-24 h-24 bg-gray-100 text-gray-300 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
              <FaShoppingCart />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">Looks like you haven't added any delicious beverages yet. Head over to our menu and pick something fresh!</p>
            <Link 
              to="/menu" 
              className="inline-block bg-[var(--primary-green)] hover:bg-[var(--primary-green-dark)] text-white font-bold py-4 px-10 rounded-full shadow-lg transition-all hover:shadow-[0_10px_20px_rgba(56,176,0,0.2)]"
            >
              Explore Menu
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl shadow-sm overflow-hidden border border-gray-100">
                {/* Cart Header */}
                <div className="hidden md:grid grid-cols-12 gap-4 border-b border-gray-100 p-6 text-sm font-bold text-gray-400 uppercase tracking-wider">
                  <div className="col-span-6">Product Details</div>
                  <div className="col-span-3 text-center">Quantity</div>
                  <div className="col-span-2 text-right">Price</div>
                  <div className="col-span-1 text-center"></div>
                </div>

                {/* Cart Items */}
                <div className="divide-y divide-gray-100">
                  <AnimatePresence>
                    {cartItems.map((item) => (
                      <motion.div 
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.2 }}
                        className="grid grid-cols-1 md:grid-cols-12 gap-4 p-6 items-center"
                      >
                        {/* Product Info */}
                        <div className="col-span-1 md:col-span-6 flex items-center gap-4">
                          <img src={item.image} alt={item.name} className="w-20 h-20 rounded-2xl object-cover bg-gray-100 shrink-0" />
                          <div>
                            <span className="text-xs font-bold text-[var(--accent-yellow)] uppercase tracking-wider">{item.category}</span>
                            <h3 className="text-lg font-bold text-[#1b4332]">{item.name}</h3>
                          </div>
                        </div>

                        {/* Quantity Controls */}
                        <div className="col-span-1 md:col-span-3 flex items-center md:justify-center mt-2 md:mt-0">
                          <div className="flex items-center border border-gray-200 rounded-full overflow-hidden bg-gray-50">
                            <button 
                              onClick={() => updateQuantity(item.id, -1)}
                              className="px-4 py-2 text-gray-500 hover:text-[var(--secondary-orange)] hover:bg-gray-100 transition-colors"
                            >
                              <FaMinus className="text-sm" />
                            </button>
                            <span className="px-4 font-bold text-gray-700 w-10 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, 1)}
                              className="px-4 py-2 text-gray-500 hover:text-[var(--primary-green)] hover:bg-gray-100 transition-colors"
                            >
                              <FaPlus className="text-sm" />
                            </button>
                          </div>
                        </div>

                        {/* Price */}
                        <div className="col-span-1 md:col-span-2 md:text-right font-extrabold text-lg text-[#1b4332] mt-2 md:mt-0">
                          ₹{item.price * item.quantity}
                        </div>

                        {/* Remove */}
                        <div className="col-span-1 md:col-span-1 md:text-center absolute md:relative right-6 top-6 md:right-auto md:top-auto">
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors focus:outline-none w-10 h-10 flex items-center justify-center rounded-full hover:bg-red-50"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl p-8 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-gray-100 sticky top-24"
              >
                <h3 className="text-2xl font-bold text-[#1b4332] mb-6">Order Summary</h3>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-semibold text-gray-800">₹{cartTotal}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax (5%)</span>
                    <span className="font-semibold text-gray-800">₹{Math.round(cartTotal * 0.05)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery</span>
                    <span className="font-bold text-[var(--primary-green)]">Free</span>
                  </div>
                </div>
                
                <div className="border-t border-gray-100 pt-6 mb-8">
                  <div className="flex justify-between items-end">
                    <span className="text-sm font-bold text-gray-500 uppercase">Total Amount</span>
                    <span className="text-4xl font-black text-[#1b4332]">₹{cartTotal + Math.round(cartTotal * 0.05)}</span>
                  </div>
                </div>

                <button className="w-full bg-[var(--primary-green)] hover:bg-[var(--primary-green-dark)] text-white font-bold py-4 rounded-xl shadow-[0_4px_14px_0_rgba(56,176,0,0.39)] transition-all text-lg mb-4 hover:shadow-[0_6px_20px_rgba(56,176,0,0.4)] hover:-translate-y-1">
                  Proceed to Checkout
                </button>
                
                <div className="bg-orange-50 rounded-xl p-4 flex gap-3 text-sm">
                  <div className="text-[var(--secondary-orange)] text-xl mt-1">🏷️</div>
                  <div>
                    <span className="font-bold text-gray-800 block mb-1">Have a promo code?</span>
                    <p className="text-gray-500">You can enter it during the checkout step.</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;

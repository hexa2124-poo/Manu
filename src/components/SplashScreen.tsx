import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Restaurant } from '../types';

export function SplashScreen({ restaurant, onComplete }: { restaurant: Restaurant, onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 800); // Wait for exit animation
    }, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-[#8B1E2D] flex flex-col items-center justify-center text-white"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 1, type: "spring", damping: 20 }}
            className="flex flex-col items-center"
          >
            <div className="w-24 h-24 rounded-2xl overflow-hidden border-4 border-white/20 mb-6 shadow-2xl">
              <img src={restaurant.logo} alt={restaurant.name} className="w-full h-full object-cover" />
            </div>
            <p className="text-[10px] uppercase font-bold tracking-widest text-[#C89B3C] mb-2">Welcome to</p>
            <h1 className="text-4xl font-display italic font-bold tracking-tight">{restaurant.name}</h1>
            <div className="mt-8 flex gap-2">
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} 
                transition={{ repeat: Infinity, duration: 1.5, delay: 0 }}
                className="w-2 h-2 rounded-full bg-[#C89B3C]" 
              />
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} 
                transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }}
                className="w-2 h-2 rounded-full bg-[#C89B3C]" 
              />
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} 
                transition={{ repeat: Infinity, duration: 1.5, delay: 0.4 }}
                className="w-2 h-2 rounded-full bg-[#C89B3C]" 
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

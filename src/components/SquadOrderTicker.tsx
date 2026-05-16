import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, UserPlus, Flame } from 'lucide-react';

const MESSAGES = [
  "Rohan just added Truffle Risotto 🍄",
  "Priya is looking at Woodfired Pizza 🍕",
  "Ananya added Artisan Iced Latte ☕",
  "Suresh just placed an order! 🎉",
  "Karan is debating between Desserts... 🍰",
  "3 people are ordering Salmon right now 🔥",
];

export function SquadOrderTicker() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % MESSAGES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-[#1a1a1a]/5 rounded-2xl p-3 mb-6 border border-black/5 flex items-center justify-between overflow-hidden">
      <div className="flex items-center gap-3">
        <div className="flex -space-x-2">
          {[1,2,3].map(i => (
            <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
              <img src={`https://i.pravatar.cc/100?u=${i + 10}`} alt="User" />
            </div>
          ))}
        </div>
        <div className="relative h-4 overflow-hidden min-w-[200px]">
          <AnimatePresence mode="wait">
            <motion.p 
              key={index}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="text-[10px] font-bold text-[#1a1a1a]/60 uppercase tracking-widest absolute"
            >
              {MESSAGES[index]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
      
      <button className="flex items-center gap-2 bg-[#1a1a1a] text-white px-3 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-tighter hover:bg-[#2a2a2a] transition whitespace-nowrap">
        <UserPlus className="w-3 h-3" />
        Invite Squad
      </button>
    </div>
  );
}

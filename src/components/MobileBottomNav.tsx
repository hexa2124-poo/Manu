import React, { useState } from 'react';
import { Home, ShoppingBag, Clock, BellRing } from 'lucide-react';
import { useStore } from '../store';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export function MobileBottomNav() {
  const { cart, setCartOpen, setOrderHistoryOpen, isOrderHistoryOpen } = useStore();
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const [waiterCalled, setWaiterCalled] = useState(false);

  const handleCallWaiter = () => {
    setWaiterCalled(true);
    setTimeout(() => setWaiterCalled(false), 3000);
  };

  return (
    <>
      <AnimatePresence>
        {waiterCalled && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-[#1a1a1a] text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest shadow-xl z-50 whitespace-nowrap flex items-center gap-2 border border-white/10"
          >
            <BellRing className="w-4 h-4 text-[#C89B3C]" />
            Waiter notified
          </motion.div>
        )}
      </AnimatePresence>
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-[#1a1a1a]/5 pb-safe pt-2 px-6 z-30 md:hidden flex justify-between items-center h-16">
        <NavItem 
          icon={<Home className="w-5 h-5" />} 
          label="Menu" 
          active={!isOrderHistoryOpen} 
          onClick={() => setOrderHistoryOpen(false)}
        />
        <NavItem 
          icon={<Clock className="w-5 h-5" />} 
          label="Orders" 
          onClick={() => setOrderHistoryOpen(true)}
          active={isOrderHistoryOpen}
        />
        
        <button 
          onClick={() => setCartOpen(true)}
          className="w-12 h-12 bg-[#8B1E2D] rounded-full flex flex-col items-center justify-center text-white -mt-6 shadow-xl border-4 border-[#F8F5EE] relative pointer-events-auto"
        >
          <ShoppingBag className="w-5 h-5" />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#C89B3C] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
              {totalItems}
            </span>
          )}
        </button>

        <NavItem 
          icon={<BellRing className={cn("w-5 h-5", waiterCalled ? "text-[#C89B3C]" : "")} />} 
          label="Waiter" 
          onClick={handleCallWaiter}
          active={waiterCalled}
        />
        <NavItem icon={<div className="w-5 h-5 rounded-full bg-gray-200 border-2 border-white outline outline-1 outline-gray-300" />} label="Profile" />
      </div>
    </>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center justify-center gap-1 min-w-[50px] transition-colors ${active ? 'text-[#8B1E2D]' : 'text-[#1a1a1a]/40'}`}
    >
      {icon}
      <span className="text-[9px] font-bold uppercase tracking-widest">{label}</span>
    </button>
  );
}

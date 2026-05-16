import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Receipt, Clock, Package } from 'lucide-react';
import { useStore } from '../store';

export function OrderHistoryModal() {
  const { isOrderHistoryOpen, setOrderHistoryOpen, orders, restaurant } = useStore();

  if (!restaurant || !isOrderHistoryOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex justify-end">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOrderHistoryOpen(false)}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        />
        <motion.div 
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="w-full max-w-md bg-white h-full relative z-10 flex flex-col shadow-2xl"
        >
          {/* Header */}
          <div className="p-4 border-b border-[#1a1a1a]/5 flex items-center justify-between bg-white shrink-0">
            <h2 className="text-2xl font-display italic font-bold text-[#8B1E2D] flex items-center gap-2">
              <Receipt className="w-5 h-5 text-[#C89B3C]" />
              Order History
            </h2>
            <button 
              onClick={() => setOrderHistoryOpen(false)}
              className="w-10 h-10 bg-[#F8F5EE] text-[#1a1a1a] rounded-full flex items-center justify-center hover:bg-gray-200 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 bg-[#FDFCF8]">
            {orders.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-400">
                <Package className="w-16 h-16 mb-4 opacity-20" />
                <p className="font-medium">No orders yet</p>
                <p className="text-sm">When you place an order, it will appear here.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map(order => (
                  <div key={order.id} className="bg-white rounded-2xl p-4 border border-[#1a1a1a]/5 shadow-sm">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <span className="text-[10px] font-mono bg-[#F8F5EE] px-2 py-0.5 rounded text-[#1a1a1a]/60">
                          {new Date(order.date).toLocaleDateString()} at {new Date(order.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        <h4 className="font-bold text-[#1a1a1a] mt-1">{order.id}</h4>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold uppercase tracking-widest text-[#C89B3C]">
                          {order.status}
                        </span>
                        <p className="font-display italic font-bold text-[#8B1E2D] mt-1">
                          {restaurant.currencySymbol}{order.total.toFixed(2)}
                        </p>
                      </div>
                    </div>
                    
                    <div className="space-y-2 mt-4 pt-4 border-t border-[#1a1a1a]/5">
                      {order.items.map(item => (
                        <div key={item.cartId} className="flex justify-between text-sm">
                          <span className="text-[#1a1a1a]/80">
                            <span className="font-medium mr-2">{item.quantity}x</span> 
                            {item.name}
                          </span>
                          <span className="text-[#1a1a1a]/60">
                            {restaurant.currencySymbol}{(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

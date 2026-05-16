import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../store';
import { Clock, ChefHat, CheckCircle, Package } from 'lucide-react';
import { Order } from '../types';

export function ActiveOrderBanner() {
  const { orders, updateOrderStatus, setOrderHistoryOpen } = useStore();
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);

  // Find the most recent active order
  useEffect(() => {
    const active = orders.find(o => o.status !== 'delivered');
    setActiveOrder(active || null);
  }, [orders]);

  // Simulate order status changes
  useEffect(() => {
    if (!activeOrder) return;

    const currentStatus = activeOrder.status;
    let nextStatus: Order['status'] | null = null;
    let delay = 0;

    if (currentStatus === 'pending') {
      nextStatus = 'preparing';
      delay = 10000; // 10 seconds
    } else if (currentStatus === 'preparing') {
      nextStatus = 'ready';
      delay = 15000; // 15 seconds
    } else if (currentStatus === 'ready') {
      nextStatus = 'delivered';
      delay = 10000; // 10 seconds
    }

    if (nextStatus && delay > 0) {
      const timer = setTimeout(() => {
        updateOrderStatus(activeOrder.id, nextStatus as Order['status']);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [activeOrder, updateOrderStatus]);

  if (!activeOrder) return null;

  const statusConfig = {
    pending: { icon: Clock, color: 'text-amber-500', bgColor: 'bg-amber-100', progress: 25, text: 'Order Pending', desc: 'Waiting for restaurant confirmation' },
    preparing: { icon: ChefHat, color: 'text-blue-500', bgColor: 'bg-blue-100', progress: 60, text: 'Preparing', desc: 'The kitchen is preparing your order' },
    ready: { icon: CheckCircle, color: 'text-green-500', bgColor: 'bg-green-100', progress: 90, text: 'Ready', desc: 'Your order is ready to be served' },
    delivered: { icon: Package, color: 'text-gray-500', bgColor: 'bg-gray-100', progress: 100, text: 'Delivered', desc: 'Order completed' },
  };

  const config = statusConfig[activeOrder.status];
  const Icon = config.icon;

  return (
    <AnimatePresence mode="wait">
      <motion.div 
        key={activeOrder.status}
        initial={{ opacity: 0, y: -20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.95 }}
        onClick={() => setOrderHistoryOpen(true)}
        className="fixed top-safe left-4 right-4 z-[100] bg-white rounded-3xl p-4 shadow-2xl border border-[#1a1a1a]/5 flex flex-col gap-3 cursor-pointer overflow-hidden"
        style={{ marginTop: '1rem' }}
      >
        <div className="flex items-center gap-4">
          <motion.div 
            initial={{ rotate: -90, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${config.bgColor} ${config.color}`}
          >
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: activeOrder.status === 'preparing' ? [0, 5, -5, 0] : 0
              }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Icon className="w-6 h-6" />
            </motion.div>
          </motion.div>
          
          <div className="flex-1">
            <div className="flex justify-between items-center mb-0.5">
              <motion.h3 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="font-bold text-[#1a1a1a] leading-tight"
              >
                {config.text}
              </motion.h3>
              <span className="text-[10px] font-mono font-bold text-[#1a1a1a]/40 uppercase tracking-widest">{activeOrder.id}</span>
            </div>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-xs text-[#1a1a1a]/60 leading-tight"
            >
              {config.desc}
            </motion.p>
          </div>
          
          <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center">
            <motion.div
              animate={{ x: [0, 2, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <span className="text-xs">➡️</span>
            </motion.div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${config.progress}%` }}
            transition={{ duration: 1, ease: "circOut" }}
            className={`h-full ${config.bgColor.replace('bg-', 'bg-').split('-')[0]}-${config.color.split('-')[1]} ${config.color.replace('text-', 'bg-')}`}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

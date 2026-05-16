import React from 'react';
import { Clock, CheckCircle2, ChefHat } from 'lucide-react';
import { cn } from '../../lib/utils';
import { mockRestaurant } from '../../data/mockData';

const MOCK_ORDERS = [
  { id: '1024', table: '12', status: 'new', time: '2 mins ago', items: [{ name: 'Truffle Mac & Cheese', qty: 1 }, { name: 'Wagyu Burger', qty: 1}], total: 42.50 },
  { id: '1025', table: '04', status: 'preparing', time: '12 mins ago', items: [{ name: 'Margherita Pizza', qty: 2 }, { name: 'Coke Zero', qty: 2}], total: 36.00 },
  { id: '1026', table: '08', status: 'ready', time: '18 mins ago', items: [{ name: 'Caesar Salad', qty: 1 }], total: 12.00 },
  { id: '1027', table: '15', status: 'new', time: 'Just now', items: [{ name: 'Spicy Basil Noodles', qty: 1 }, { name: 'Spring Rolls', qty: 1}], total: 28.50 },
];

export function LiveOrdersView() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-[#1a1a1a]">Live Orders</h1>
        <p className="text-xs text-[#1a1a1a]/50 uppercase tracking-widest mt-1">Kitchen Display System</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100vh-200px)] overflow-hidden">
        <OrderColumn title="New Orders" status="new" icon={<Clock className="w-4 h-4" />} />
        <OrderColumn title="Preparing" status="preparing" icon={<ChefHat className="w-4 h-4" />} />
        <OrderColumn title="Ready to Serve" status="ready" icon={<CheckCircle2 className="w-4 h-4" />} />
      </div>
    </div>
  );
}

function OrderColumn({ title, status, icon }: { title: string, status: string, icon: React.ReactNode }) {
  const orders = MOCK_ORDERS.filter(o => o.status === status);
  return (
    <div className="bg-white/50 border border-[#1a1a1a]/5 rounded-3xl p-4 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4 px-2">
        <h3 className="font-bold text-sm uppercase tracking-widest flex items-center gap-2 text-[#1a1a1a]">
          {icon}
          {title}
        </h3>
        <span className="bg-white px-2 py-0.5 rounded-full text-xs font-bold shadow-sm">{orders.length}</span>
      </div>
      
      <div className="flex-1 overflow-y-auto space-y-4 hide-scrollbar">
        {orders.map(order => (
          <div key={order.id} className="bg-white rounded-2xl p-5 shadow-sm border border-[#1a1a1a]/5 hover:shadow-md transition">
            <div className="flex justify-between items-start mb-4 border-b border-[#F8F5EE] pb-3">
              <div>
                <h4 className="font-display italic font-bold text-xl text-[#8B1E2D]">Table {order.table}</h4>
                <p className="text-[10px] text-[#1a1a1a]/40 uppercase tracking-widest">Order #{order.id}</p>
              </div>
              <div className="bg-[#F8F5EE] px-2 py-1 rounded text-xs font-bold text-[#C89B3C]">
                {order.time}
              </div>
            </div>
            
            <div className="space-y-2 mb-4">
              {order.items.map((item, i) => (
                <div key={i} className="flex justify-between items-start text-sm">
                  <span className="flex gap-2">
                    <span className="font-bold text-[#1a1a1a]/40">{item.qty}x</span>
                    <span className="font-medium text-[#1a1a1a]">{item.name}</span>
                  </span>
                </div>
              ))}
            </div>
            
            <div className="flex items-center gap-2 pt-4 border-t border-[#F8F5EE]">
              {status === 'new' && (
                <button className="flex-1 bg-[#8B1E2D] text-white py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest active:scale-95 transition">
                  Accept & Cook
                </button>
              )}
              {status === 'preparing' && (
                <button className="flex-1 border border-[#8B1E2D] text-[#8B1E2D] py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-[#8B1E2D]/5 active:scale-95 transition">
                  Mark Ready
                </button>
              )}
              {status === 'ready' && (
                <button className="flex-1 border border-[#C89B3C] text-[#C89B3C] py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-[#C89B3C]/5 active:scale-95 transition">
                  Mark Served
                </button>
              )}
            </div>
          </div>
        ))}
        {orders.length === 0 && (
          <div className="h-40 flex flex-col items-center justify-center text-[#1a1a1a]/20">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1a1a1a]/30">No orders here</p>
          </div>
        )}
      </div>
    </div>
  );
}

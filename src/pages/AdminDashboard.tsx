import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Store, 
  QrCode, 
  UtensilsCrossed, 
  Tags, 
  Settings, 
  TrendingUp,
  Clock,
  MenuSquare,
  Upload
} from 'lucide-react';
import { mockRestaurant } from '../data/mockData';
import { ImportMenuModal } from '../components/ImportMenuModal';
import { LiveOrdersView } from '../components/admin/LiveOrdersView';
import { QRCodesView } from '../components/admin/QRCodesView';

export default function AdminDashboard() {
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-[#F8F5EE] flex flex-col md:flex-row">
      {/* Mobile Topbar */}
      <div className="md:hidden bg-[#8B1E2D] text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#C89B3C] rounded-lg flex items-center justify-center text-white font-sans font-bold text-sm">
            Q
          </div>
          <span className="font-display font-semibold text-lg tracking-tight uppercase italic">QR Serve</span>
        </div>
        <button className="p-2"><MenuSquare className="w-6 h-6" /></button>
      </div>

      {/* Sidebar */}
      <aside className="w-64 bg-[#8B1E2D] text-white border-r border-[#1a1a1a]/10 hidden md:flex flex-col shrink-0 min-h-screen">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-[#C89B3C] rounded-xl flex items-center justify-center text-white font-sans font-bold text-xl">
              Q
            </div>
            <span className="font-display font-semibold text-xl tracking-tight uppercase italic">QR Serve</span>
          </div>
          
          <nav className="flex flex-col gap-2">
            <NavItem 
              icon={<LayoutDashboard />} 
              label="Dashboard" 
              active={activeTab === 'dashboard'} 
              onClick={() => setActiveTab('dashboard')} 
            />
            <NavItem 
              icon={<Store />} 
              label="Orders" 
              badge="12" 
              active={activeTab === 'orders'} 
              onClick={() => setActiveTab('orders')} 
            />
            <NavItem 
              icon={<UtensilsCrossed />} 
              label="Menu Items" 
              active={activeTab === 'menu'} 
              onClick={() => setActiveTab('menu')} 
            />
            <NavItem 
              icon={<Tags />} 
              label="Categories" 
              active={activeTab === 'categories'} 
              onClick={() => setActiveTab('categories')} 
            />
            <NavItem 
              icon={<QrCode />} 
              label="QR Codes" 
              active={activeTab === 'qr'} 
              onClick={() => setActiveTab('qr')} 
            />
            <NavItem 
              icon={<Settings />} 
              label="Settings" 
              active={activeTab === 'settings'} 
              onClick={() => setActiveTab('settings')} 
            />
          </nav>
        </div>
        
        <div className="mt-auto p-4 bg-black/20 m-6 rounded-xl">
          <div className="flex flex-col gap-1">
            <p className="text-xs text-white/50">Pro Plan</p>
            <p className="font-semibold text-sm leading-tight">{mockRestaurant.name}</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto w-full">
        <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8">
          {activeTab === 'dashboard' && (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-display font-bold text-[#1a1a1a]">Performance Overview</h1>
                  <p className="text-xs text-[#1a1a1a]/50 uppercase tracking-widest mt-1">Welcome back, {mockRestaurant.name} team</p>
                </div>
                <div className="flex gap-4">
                  <button 
                    onClick={() => setIsImportModalOpen(true)}
                    className="px-6 py-2 border border-[#8B1E2D] text-[#8B1E2D] rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#8B1E2D]/5 transition flex items-center gap-2"
                  >
                    <Upload className="w-4 h-4 cursor-pointer" />
                    <span className="hidden md:inline">Import Menu</span>
                  </button>
                  <button className="px-6 py-2 bg-[#8B1E2D] text-white rounded-full text-xs font-bold uppercase tracking-widest shadow-xl border border-white/20 active:scale-95 transition-transform">
                    <span className="hidden md:inline">Create Item</span>
                  </button>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard 
                  title="Today's Revenue" 
                  value={`${mockRestaurant.currencySymbol}24,500`}
                  trend="+12.5%" 
                  icon={<TrendingUp className="text-green-600" />} 
                />
                <StatCard 
                  title="Orders Today" 
                  value="142" 
                  trend="+5.2%" 
                  icon={<Store className="text-blue-600" />} 
                />
                <StatCard 
                  title="Avg. Prep Time" 
                  value="18 min" 
                  trend="-2.1%" 
                  negative 
                  icon={<Clock className="text-purple-600" />} 
                />
              </div>

              {/* Recent Orders Overview */}
              <div className="bg-white border border-[#1a1a1a]/5 rounded-3xl p-6 shadow-sm">
                <h2 className="text-sm font-bold uppercase tracking-widest mb-4">Recent Orders</h2>
                <div className="space-y-3">
                  {[1, 2, 3].map((_, i) => (
                    <div key={i} className="flex items-center justify-between p-3 border-b border-[#F8F5EE] hover:bg-[#F8F5EE]/50 transition">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-[#F8F5EE] rounded-full flex items-center justify-center font-bold text-xs text-[#1a1a1a]">
                          {1024 + i}
                        </div>
                        <div>
                          <p className="font-bold text-sm text-[#1a1a1a]">Table {12 + i} Order</p>
                          <p className="text-[10px] opacity-40 uppercase">3 items • {i === 0 ? 'Just now' : `${i * 15} mins ago`}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <span className="font-semibold text-[#1a1a1a]">{mockRestaurant.currencySymbol}{(1450 + i * 200).toLocaleString()}</span>
                        <span className={`px-2 py-1 rounded text-[10px] font-bold ${i === 0 ? 'bg-gray-100 text-gray-500' : 'bg-blue-100 text-blue-700'}`}>
                          {i === 0 ? 'PREPARING' : 'COMPLETED'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'orders' && <LiveOrdersView />}
          {activeTab === 'qr' && <QRCodesView />}
          {(activeTab === 'menu' || activeTab === 'categories' || activeTab === 'settings') && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <h2 className="text-2xl font-display font-bold text-[#1a1a1a] mb-2">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h2>
              <p className="text-sm text-[#1a1a1a]/50">This section is currently under construction.</p>
            </div>
          )}
        </div>
      </main>

      <ImportMenuModal isOpen={isImportModalOpen} onClose={() => setIsImportModalOpen(false)} />
    </div>
  );
}

function NavItem({ icon, label, active, badge, onClick }: { icon: React.ReactNode, label: string, active?: boolean, badge?: string, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center justify-between p-3 rounded-lg transition ${active ? 'bg-white/10' : 'opacity-60 hover:opacity-100 hover:bg-white/5'}`}
    >
      <div className="flex items-center gap-3">
        {React.cloneElement(icon as React.ReactElement, { className: 'w-4 h-4' })}
        <span className="text-sm font-medium">{label}</span>
      </div>
      {badge && (
        <span className="bg-[#C89B3C] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
          {badge}
        </span>
      )}
    </button>
  );
}

function StatCard({ title, value, trend, icon, negative }: { title: string, value: string, trend: string, icon: React.ReactNode, negative?: boolean }) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#1a1a1a]/5 flex flex-col justify-between h-40 relative overflow-hidden group">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs font-bold text-[#C89B3C] uppercase tracking-wider mb-2">{title}</p>
          <h3 className="text-4xl font-light italic font-display text-[#8B1E2D]">{value}</h3>
        </div>
      </div>
      <div className="mt-4">
        <span className={`text-sm font-semibold ${negative ? 'text-red-600' : 'text-green-600'}`}>{trend}</span>
        <span className="text-[10px] text-black/30 uppercase tracking-widest ml-2">from yesterday</span>
      </div>
    </div>
  );
}

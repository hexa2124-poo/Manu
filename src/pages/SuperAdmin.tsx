import React from 'react';
import { Store, Users, Activity, BarChart3, Settings, ShieldCheck, Menu } from 'lucide-react';

export default function SuperAdmin() {
  return (
    <div className="min-h-screen bg-[#F8F5EE] text-[#1a1a1a] flex flex-col md:flex-row">
      {/* Mobile Topbar */}
      <div className="md:hidden bg-[#8B1E2D] text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#C89B3C] rounded-lg flex items-center justify-center text-white font-sans font-bold text-sm">
            SA
          </div>
          <span className="font-display font-semibold text-lg tracking-tight uppercase italic">QR Serve HQ</span>
        </div>
        <button className="p-2"><Menu className="w-6 h-6" /></button>
      </div>

      <aside className="w-64 bg-[#8B1E2D] text-white border-r border-[#1a1a1a]/10 hidden md:flex flex-col shrink-0 min-h-screen">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-[#C89B3C] rounded-xl flex items-center justify-center text-white font-sans font-bold text-xl">
              SA
            </div>
            <span className="font-display font-semibold text-xl tracking-tight uppercase italic">QR Serve HQ</span>
          </div>
          
          <nav className="flex flex-col gap-2">
            <NavItem icon={<Activity />} label="Overview" active />
            <NavItem icon={<Store />} label="Restaurants" badge="42" />
            <NavItem icon={<Users />} label="Users" />
            <NavItem icon={<BarChart3 />} label="Revenue" />
            <NavItem icon={<Settings />} label="Settings" />
          </nav>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <div className="p-8 max-w-7xl mx-auto space-y-8">
          <div>
            <h1 className="text-2xl font-display font-bold text-[#1a1a1a]">Super Admin HQ</h1>
            <p className="text-xs text-[#1a1a1a]/50 uppercase tracking-widest mt-1">Platform overview and management</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <StatCard title="Active Restaurants" value="42" trend="+3 this week" />
            <StatCard title="Total Users" value="12.4k" trend="+5% this week" />
            <StatCard title="MRR" value="$14,500" trend="+12% this month" />
            <StatCard title="Platform Uptime" value="99.99%" trend="Last 30 days" />
          </div>

          <div className="bg-white border border-[#1a1a1a]/5 shadow-sm rounded-3xl p-6">
            <h2 className="text-sm font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#8B1E2D]" /> Recent Signups
            </h2>
            <div className="space-y-3">
              {['Truffle & Co.', 'Burger Joint', 'Sushi Zen', 'Pasta Place'].map((name, i) => (
                <div key={name} className="flex justify-between items-center p-3 border-b border-[#F8F5EE] hover:bg-[#F8F5EE]/50 transition">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-[#F8F5EE] rounded-full flex items-center justify-center">
                      <Store className="w-4 h-4 text-[#1a1a1a]" />
                    </div>
                    <div>
                      <p className="font-bold text-sm text-[#1a1a1a]">{name}</p>
                      <p className="text-[10px] opacity-40 uppercase">{name.toLowerCase().replace(/ /g, '')}.qrserve.in</p>
                    </div>
                  </div>
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded">ACTIVE</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, badge }: { icon: React.ReactNode, label: string, active?: boolean, badge?: string }) {
  return (
    <a href="#" className={`flex items-center justify-between p-3 rounded-lg transition ${active ? 'bg-white/10' : 'opacity-60 hover:opacity-100'}`}>
      <div className="flex items-center gap-3">
        {React.cloneElement(icon as React.ReactElement, { className: 'w-4 h-4' })}
        <span className="text-sm font-medium">{label}</span>
      </div>
      {badge && (
        <span className="bg-[#C89B3C] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
          {badge}
        </span>
      )}
    </a>
  );
}

function StatCard({ title, value, trend }: { title: string, value: string, trend: string }) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#1a1a1a]/5 flex flex-col justify-between h-40">
      <div>
        <p className="text-xs font-bold text-[#C89B3C] uppercase tracking-wider mb-2">{title}</p>
        <h3 className="text-4xl font-light italic font-display text-[#8B1E2D]">{value}</h3>
      </div>
      <p className="text-[10px] text-black/30 uppercase tracking-widest mt-4">{trend}</p>
    </div>
  );
}

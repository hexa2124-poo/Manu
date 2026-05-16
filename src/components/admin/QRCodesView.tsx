import React from 'react';
import { QrCode, Download, Printer, Info } from 'lucide-react';
import { mockRestaurant } from '../../data/mockData';

export function QRCodesView() {
  const tables = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-[#1a1a1a]">QR Codes</h1>
          <p className="text-xs text-[#1a1a1a]/50 uppercase tracking-widest mt-1">Manage and Print Table QRs</p>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-2 border border-[#8B1E2D] text-[#8B1E2D] rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#8B1E2D]/5 transition flex items-center gap-2">
            <Printer className="w-4 h-4" />
            Print All
          </button>
        </div>
      </div>

      <div className="bg-[#F8F5EE] border border-[#C89B3C]/20 rounded-3xl p-6 flex items-start gap-4">
         <div className="w-10 h-10 bg-[#C89B3C]/10 rounded-full flex items-center justify-center shrink-0">
           <Info className="w-5 h-5 text-[#C89B3C]" />
         </div>
         <div>
           <h4 className="font-bold text-sm text-[#1a1a1a]">How QR Ordering Works</h4>
           <p className="text-xs text-[#1a1a1a]/60 mt-1 leading-relaxed max-w-3xl">Print these QR codes and place them on your tables. When customers scan the code, they will be taken directly to your digital menu with their table number automatically detected. Orders placed will appear instantly in the Live Orders tab.</p>
         </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {tables.map(table => (
          <div key={table} className="bg-white rounded-3xl p-6 shadow-sm border border-[#1a1a1a]/5 flex flex-col items-center text-center group">
            <div className="w-full aspect-square bg-[#F8F5EE] rounded-2xl mb-4 p-4 border border-[#1a1a1a]/10 relative">
              <QrCode className="w-full h-full text-[#1a1a1a]" strokeWidth={1} />
              <div className="absolute inset-0 bg-white/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-2xl backdrop-blur-sm">
                <button className="bg-[#8B1E2D] text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
            <h3 className="font-display italic font-bold text-lg text-[#8B1E2D]">Table {table}</h3>
            <p className="text-[10px] text-[#1a1a1a]/40 uppercase tracking-widest mt-1">T-{table.toString().padStart(3, '0')}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

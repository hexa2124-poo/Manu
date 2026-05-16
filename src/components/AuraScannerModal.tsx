import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Fingerprint } from 'lucide-react';
import { useStore } from '../store';

export function AuraScannerModal() {
  const { activeGame, setActiveGame, setDiscount } = useStore();
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<number | null>(null);

  if (activeGame !== 'aurascanner') return null;

  const startScan = () => {
    setScanning(true);
    setTimeout(() => {
      const aura = Math.floor(Math.random() * 20000) - 5000; // -5000 to +15000
      setResult(aura);
      setScanning(false);
      if (aura > 5000) {
        setDiscount(20);
      } else if (aura > 0) {
        setDiscount(10);
      }
    }, 2500);
  };

  const closeGame = () => setActiveGame(null);

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-gradient-to-br from-amber-200 via-orange-300 to-rose-400">
      <button onClick={closeGame} className="absolute top-6 right-6 w-10 h-10 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition hover:bg-white/50">
        <X className="w-5 h-5" />
      </button>

      <div className="w-full max-w-sm">
        <div className="bg-white/20 backdrop-blur-xl p-8 rounded-[3rem] text-center border border-white/40 shadow-2xl text-white">
          <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-80" />
          <h2 className="text-3xl font-black italic uppercase tracking-widest mb-2 drop-shadow-sm">Aura Scanner</h2>
          
          <div className="h-48 flex items-center justify-center my-8">
            {result !== null ? (
              <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center">
                <span className="text-6xl font-black mb-2">{result > 0 ? '+' : ''}{result}</span>
                <span className="text-sm font-bold uppercase tracking-widest opacity-80">Aura Points</span>
                {result > 5000 && <p className="mt-4 font-bold text-amber-900 bg-amber-100 px-4 py-2 rounded-full text-xs">20% Discount unlocked!</p>}
                {result > 0 && result <= 5000 && <p className="mt-4 font-bold text-amber-900 bg-amber-100 px-4 py-2 rounded-full text-xs">10% Discount unlocked!</p>}
                {result <= 0 && <p className="mt-4 font-bold text-rose-900 bg-rose-100 px-4 py-2 rounded-full text-xs">Negative Aura. Yikes.</p>}
              </motion.div>
            ) : (
              <button
                onPointerDown={startScan}
                className={`relative w-32 h-32 rounded-full flex items-center justify-center border-4 border-white/50 transition-all ${scanning ? 'scale-90 bg-white/30' : 'bg-white/10 hover:bg-white/20'}`}
              >
                <Fingerprint className={`w-16 h-16 ${scanning ? 'opacity-100 animate-pulse' : 'opacity-60'}`} />
                {scanning && (
                  <motion.div
                    className="absolute inset-0 border-4 border-white rounded-full"
                    animate={{ scale: [1, 1.5], opacity: [1, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                )}
              </button>
            )}
          </div>

          <p className="text-sm font-bold uppercase tracking-widest opacity-60 h-8">
            {result !== null ? '' : scanning ? 'Scanning your vibe...' : 'Press and hold to scan'}
          </p>

          {result !== null && (
            <button onClick={closeGame} className="w-full mt-6 bg-white text-rose-500 font-black uppercase py-4 rounded-2xl hover:bg-rose-50 hover:text-rose-600 transition shadow-xl">
              Accept Fate
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

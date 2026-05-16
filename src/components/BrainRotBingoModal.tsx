import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, LayoutGrid, Trophy } from 'lucide-react';
import { useStore } from '../store';

const TERMS = ["Skibidi", "Ohio", "Rizz", "Gyatt", "Sigma", "Mewing", "Looksmaxxing", "Fanum Tax", "Livvy Dunne"];

export function BrainRotBingoModal() {
  const { activeGame, setActiveGame, setDiscount } = useStore();
  const [selected, setSelected] = useState<number[]>([]);
  const [won, setWon] = useState(false);

  if (activeGame !== 'brainrotbingo') return null;

  const toggleBingo = (idx: number) => {
    if (won) return;
    const newSel = selected.includes(idx) ? selected.filter(i => i !== idx) : [...selected, idx];
    setSelected(newSel);
    
    // Check win (3 in a row, col, or diag - simple logic, total 9 cells)
    const wins = [
      [0,1,2], [3,4,5], [6,7,8], // rows
      [0,3,6], [1,4,7], [2,5,8], // cols
      [0,4,8], [2,4,6] // diag
    ];
    
    const isWinner = wins.some(line => line.every(i => newSel.includes(i)));
    if (isWinner) {
      setWon(true);
      setDiscount(15);
    }
  };

  const closeGame = () => setActiveGame(null);

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#E6E6FA]">
      <button onClick={closeGame} className="absolute top-6 right-6 w-10 h-10 bg-indigo-900/10 rounded-full flex items-center justify-center text-indigo-900 transition hover:bg-indigo-900/20">
        <X className="w-5 h-5" />
      </button>

      <div className="w-full max-w-sm">
        <div className="bg-white rounded-3xl p-6 shadow-2xl border-4 border-indigo-200">
          <div className="text-center mb-6">
            <LayoutGrid className="w-10 h-10 text-indigo-500 mx-auto mb-2" />
            <h2 className="text-2xl font-black italic uppercase text-indigo-900">Brain Rot Bingo</h2>
            <p className="text-xs font-bold text-indigo-400 mt-1 uppercase tracking-widest">Format 3 in a row for 15% OFF</p>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-6">
            {TERMS.map((term, i) => (
              <button
                key={i}
                onClick={() => toggleBingo(i)}
                className={`aspect-square flex items-center justify-center p-2 rounded-xl text-xs font-black uppercase text-center transition-all ${selected.includes(i) ? 'bg-indigo-500 text-white scale-95 shadow-inner' : 'bg-indigo-50 text-indigo-900 hover:bg-indigo-100'}`}
              >
                {term}
              </button>
            ))}
          </div>

          <AnimatePresence>
            {won && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center">
                <Trophy className="w-8 h-8 mx-auto text-yellow-500 mb-2" />
                <p className="font-bold text-indigo-900 mb-4 uppercase tracking-widest text-sm">Bingo! Discount Applied.</p>
                <button onClick={closeGame} className="w-full bg-indigo-500 text-white font-bold uppercase py-3 rounded-xl hover:bg-indigo-600">Claim & Close</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

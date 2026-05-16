import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Shirt, CheckCircle, XCircle } from 'lucide-react';
import { useStore } from '../store';

const OUTFITS = [
  { id: 1, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=400&h=500", w: true },
  { id: 2, image: "https://images.unsplash.com/photo-1550614000-4b95da895a94?auto=format&fit=crop&q=80&w=400&h=500", w: true },
  { id: 3, image: "https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?auto=format&fit=crop&q=80&w=400&h=500", w: false },
  { id: 4, image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=400&h=500", w: true },
];

export function FitCheckModal() {
  const { activeGame, setActiveGame, setDiscount } = useStore();
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  
  if (activeGame !== 'fitcheck') return null;

  const handleVote = (voteW: boolean) => {
    if (feedback) return; // Prevent double clicking
    
    const isCorrect = OUTFITS[index].w === voteW;
    setFeedback(isCorrect ? 'correct' : 'wrong');
    if (isCorrect) setScore(s => s + 1);

    setTimeout(() => {
      setFeedback(null);
      if (index < OUTFITS.length - 1) {
        setIndex(i => i + 1);
      } else {
        if (score >= 3 || (isCorrect && score + 1 >= 3)) setDiscount(15);
      }
    }, 1000);
  };

  const closeGame = () => setActiveGame(null);

  const gameOver = index === OUTFITS.length - 1 && feedback === null; // Note: simplified logic

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#E0FFFF]">
      <button onClick={closeGame} className="absolute top-6 right-6 w-10 h-10 bg-cyan-900/10 rounded-full flex items-center justify-center text-cyan-900 transition hover:bg-cyan-900/20">
        <X className="w-5 h-5" />
      </button>

      <div className="w-full max-w-sm">
        {OUTFITS.length === index && feedback === null ? (
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white p-8 rounded-3xl text-center shadow-2xl">
            <h2 className="text-3xl font-black italic uppercase mb-2">Fashion {score >= 3 ? "Killa" : "Victim"}</h2>
            <p className="font-bold text-gray-500 mb-6">You got {score}/{OUTFITS.length} right.</p>
            {score >= 3 && <p className="text-cyan-600 font-bold mb-4 font-mono">15% Discount Unlocked!</p>}
            <button onClick={closeGame} className="w-full bg-cyan-500 text-white font-bold uppercase py-4 rounded-xl shadow-lg hover:bg-cyan-600">Finish</button>
          </motion.div>
        ) : (
          <div className="bg-white rounded-[2rem] p-4 shadow-2xl">
            <div className="flex items-center justify-between mb-4 px-2">
              <h2 className="text-xl font-black italic uppercase flex items-center gap-2"><Shirt className="w-6 h-6 text-cyan-500"/> Fit Check</h2>
              <span className="font-mono font-bold text-cyan-500 bg-cyan-50 px-3 py-1 rounded-full">{index + 1}/{OUTFITS.length}</span>
            </div>
            
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-4 bg-gray-100 flex items-center justify-center">
              {OUTFITS[index] && (
                <img src={OUTFITS[index].image} alt="Outfit" className="absolute inset-0 w-full h-full object-cover" />
              )}
              <AnimatePresence>
                {feedback === 'correct' && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="absolute inset-0 bg-green-500/50 flex items-center justify-center">
                    <CheckCircle className="w-24 h-24 text-white" />
                  </motion.div>
                )}
                {feedback === 'wrong' && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="absolute inset-0 bg-red-500/50 flex items-center justify-center">
                    <XCircle className="w-24 h-24 text-white" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex gap-4">
              <button disabled={!!feedback} onClick={() => handleVote(false)} className="flex-1 py-4 font-black text-xl italic uppercase bg-red-100 text-red-600 rounded-xl hover:bg-red-200">L Fit</button>
              <button disabled={!!feedback} onClick={() => handleVote(true)} className="flex-1 py-4 font-black text-xl italic uppercase bg-green-100 text-green-600 rounded-xl hover:bg-green-200">W Fit</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

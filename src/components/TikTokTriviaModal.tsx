import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Music, Trophy } from 'lucide-react';
import { useStore } from '../store';

const Q = [
  { q: "What does 'POV' mean?", a: ["Point of Value", "Point of View", "People on Video"], ans: 1 },
  { q: "Which sound goes 'My money don't jiggle jiggle, it...'", a: ["Rolls", "Folds", "Shakes"], ans: 1 },
  { q: "What do you call someone trying way too hard to be cool?", a: ["Sigma", "Pick me", "NPC"], ans: 1 }
];

export function TikTokTriviaModal() {
  const { activeGame, setActiveGame, setDiscount } = useStore();
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);

  if (activeGame !== 'tiktoktrivia') return null;

  const handleAns = (idx: number) => {
    let newScore = score;
    if (idx === Q[step].ans) newScore += 1;
    setScore(newScore);
    
    if (step < Q.length - 1) {
      setStep(s => s + 1);
    } else {
      if (newScore === Q.length) setDiscount(20);
      setStep(Q.length); // game over state
    }
  };

  const closeGame = () => setActiveGame(null);

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#000000]">
      <button onClick={closeGame} className="absolute top-6 right-6 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white transition hover:bg-white/40">
        <X className="w-5 h-5" />
      </button>

      <div className="w-full max-w-sm">
        {step < Q.length ? (
          <div className="bg-[#1a1a1a] border-4 border-[#ff0050] border-r-[#00f2fe] p-8 rounded-3xl text-center shadow-[0_0_40px_rgba(255,0,80,0.3)]">
            <Music className="w-12 h-12 text-[#ff0050] mx-auto mb-4" />
            <h2 className="text-2xl font-black italic uppercase text-white mb-6">TikTok Trivia</h2>
            
            <p className="text-white text-xl font-bold mb-8 leading-tight">{Q[step].q}</p>
            
            <div className="flex flex-col gap-3">
              {Q[step].a.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleAns(i)}
                  className="bg-white/10 hover:bg-white/20 text-white font-bold p-4 rounded-xl border border-white/10 transition-colors"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-[#1a1a1a] border-4 border-[#00f2fe] p-8 rounded-3xl text-center shadow-[0_0_40px_rgba(0,242,254,0.3)]">
            <Trophy className="w-16 h-16 mx-auto text-[#00f2fe] mb-4" />
            <h2 className="text-3xl font-black italic uppercase text-white mb-2">Score: {score}/{Q.length}</h2>
            {score === Q.length ? (
              <p className="text-[#ff0050] font-bold mb-6">Flawless! 20% Discount unlocked.</p>
            ) : (
              <p className="text-white/60 font-bold mb-6">You're getting old. No discount for you.</p>
            )}
            <button onClick={closeGame} className="w-full bg-[#ff0050] text-white font-bold uppercase py-4 rounded-xl hover:bg-red-600">Close</button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

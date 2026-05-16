import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, MessageCircle, Trophy } from 'lucide-react';
import { useStore } from '../store';

const QUESTIONS = [
  { term: "Cap", a: ["Hat", "Lie", "Good"], ans: 1 },
  { term: "Bussin", a: ["Really good", "Driving a bus", "Tired"], ans: 0 },
  { term: "Drip", a: ["Leaky faucet", "Crying", "Stylish outfit"], ans: 2 }
];

export function SlangGuesserModal() {
  const { activeGame, setActiveGame, setDiscount } = useStore();
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<number | null>(null);

  if (activeGame !== 'slangguesser') return null;

  const handleAns = (idx: number) => {
    if (feedback !== null) return;
    
    const isCorrect = idx === QUESTIONS[step].ans;
    setFeedback(idx);

    setTimeout(() => {
      let newScore = score;
      if (isCorrect) newScore += 1;
      setScore(newScore);
      
      setFeedback(null);
      if (step < QUESTIONS.length - 1) {
        setStep(s => s + 1);
      } else {
        if (newScore === QUESTIONS.length) setDiscount(15);
        setStep(QUESTIONS.length);
      }
    }, 1000);
  };

  const closeGame = () => setActiveGame(null);

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#E8F5E9]">
      <button onClick={closeGame} className="absolute top-6 right-6 w-10 h-10 bg-emerald-900/10 rounded-full flex items-center justify-center text-emerald-900 transition hover:bg-emerald-900/20">
        <X className="w-5 h-5" />
      </button>

      <div className="w-full max-w-sm">
        {step < QUESTIONS.length ? (
          <div className="bg-white p-8 rounded-3xl shadow-xl border-4 border-emerald-400">
            <MessageCircle className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
            <h2 className="text-2xl font-black italic uppercase text-center text-emerald-900 mb-6 tracking-widest">Slang Guesser</h2>
            
            <div className="bg-emerald-100 rounded-2xl py-6 text-center mb-6">
              <span className="text-3xl font-black uppercase tracking-wider text-emerald-800">"{QUESTIONS[step].term}"</span>
            </div>
            
            <div className="flex flex-col gap-3">
              {QUESTIONS[step].a.map((opt, i) => {
                let bgColor = "bg-gray-100";
                if (feedback === i) {
                  bgColor = i === QUESTIONS[step].ans ? "bg-green-500 text-white" : "bg-red-500 text-white";
                } else if (feedback !== null && i === QUESTIONS[step].ans) {
                  bgColor = "bg-green-500 text-white";
                }
                
                return (
                  <button
                    key={i}
                    onClick={() => handleAns(i)}
                    className={`font-bold p-4 rounded-xl border-2 border-transparent transition-colors ${bgColor} ${feedback === null ? 'hover:border-emerald-400' : ''}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white p-8 rounded-3xl text-center shadow-xl border-4 border-emerald-400">
            <Trophy className="w-16 h-16 mx-auto text-emerald-500 mb-4" />
            <h2 className="text-3xl font-black italic uppercase mb-2 text-emerald-900">Score: {score}/{QUESTIONS.length}</h2>
            {score === QUESTIONS.length ? (
              <p className="text-emerald-600 font-bold mb-6 font-mono text-sm uppercase">Flawless! 15% OFF applied.</p>
            ) : (
              <p className="text-gray-500 font-bold mb-6 text-sm">Need to brush up on your slang.</p>
            )}
            <button onClick={closeGame} className="w-full bg-emerald-500 text-white font-bold uppercase py-4 rounded-xl hover:bg-emerald-600 shadow-lg transition">Close</button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

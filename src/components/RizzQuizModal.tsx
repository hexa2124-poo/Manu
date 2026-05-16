import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Zap, ArrowRight, Trophy } from 'lucide-react';
import { useStore } from '../store';

const QUESTIONS = [
  { q: "You accidentally make eye contact with your crush from across the room. You:", opts: ["Look away instantly (0 rizz)", "Hold it, smile, then look away (+5 rizz)", "Stare unblinkingly until they leave (-5 rizz)"], answers: [0, 5, -5] },
  { q: "They drop their pen. You:", opts: ["Kick it to them (-2 rizz)", "Pick it up and hand it over (+2 rizz)", "Pick it up and say 'Finders keepers' with a smirk (+6 rizz)"], answers: [-2, 2, 6] },
  { q: "How do you start a DM?", opts: ["Hey (0 rizz)", "Send a highly contextual meme (+8 rizz)", "Wsg (-1 rizz)"], answers: [0, 8, -1] }
];

export function RizzQuizModal() {
  const { activeGame, setActiveGame, setDiscount } = useStore();
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  if (activeGame !== 'rizzquiz') return null;

  const handleAnswer = (points: number) => {
    const newScore = score + points;
    setScore(newScore);
    if (step < QUESTIONS.length - 1) {
      setStep(s => s + 1);
    } else {
      setFinished(true);
      if (newScore > 10) setDiscount(15);
      else if (newScore > 5) setDiscount(10);
    }
  };

  const closeGame = () => setActiveGame(null);

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#FFE87C]">
      <div className="absolute top-6 right-6">
        <button onClick={closeGame} className="w-10 h-10 bg-black/10 rounded-full flex items-center justify-center text-black hover:bg-black/20 transition">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="w-full max-w-sm">
        {!finished ? (
          <div className="bg-white p-6 rounded-3xl shadow-xl border-4 border-black">
            <Zap className="w-10 h-10 text-yellow-500 mb-4" />
            <h2 className="text-2xl font-black italic uppercase tracking-wider mb-2">Rizz Quiz</h2>
            <p className="text-sm font-bold text-gray-500 mb-6">Question {step + 1} / {QUESTIONS.length}</p>
            <p className="text-lg font-bold mb-6 leading-tight">{QUESTIONS[step].q}</p>
            
            <div className="flex flex-col gap-3">
              {QUESTIONS[step].opts.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(QUESTIONS[step].answers[i])}
                  className="bg-gray-100 hover:bg-yellow-100 border-2 border-transparent hover:border-yellow-400 text-left p-4 rounded-xl font-bold transition-all flex justify-between items-center group"
                >
                  <span className="text-sm">{opt}</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 text-yellow-600 transition-opacity" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white p-6 rounded-3xl shadow-xl text-center border-4 border-black">
            <Trophy className="w-16 h-16 mx-auto text-yellow-500 mb-4" />
            <h2 className="text-3xl font-black italic uppercase tracking-wider mb-2">Rizz Level: {score}</h2>
            <p className="font-bold mb-6">
              {score > 10 ? "W Rizz. You're unstoppable." : score > 5 ? "Average Rizz. Could be worse." : "L Rizz. It's over for you."}
            </p>
            {score > 5 && <p className="mb-6 font-mono font-bold text-yellow-600 bg-yellow-50 p-2 rounded-lg">You won a {score > 10 ? 15 : 10}% discount!</p>}
            
            <button onClick={closeGame} className="w-full bg-black text-white font-bold uppercase py-4 rounded-xl hover:bg-gray-800 transition">
              {score > 5 ? 'Claim Discount' : 'Try Again Later'}
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Smile, Trophy } from 'lucide-react';
import { useStore } from '../store';

const LEVELS = [
  { emojis: "🦇👨", answer: "Batman" },
  { emojis: "🕷️👨", answer: "Spiderman" },
  { emojis: "🧊🚢💔", answer: "Titanic" },
  { emojis: "👻🚫", answer: "Ghostbusters" },
  { emojis: "🦁👑", answer: "Lion King" }
];

export function EmojiDecoderModal() {
  const { activeGame, setActiveGame, setDiscount } = useStore();
  const [level, setLevel] = useState(0);
  const [guess, setGuess] = useState('');
  const [error, setError] = useState(false);
  const [won, setWon] = useState(false);

  if (activeGame !== 'emojidecoder') return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (guess.toLowerCase().replace(/[^a-z0-9]/g, '') === LEVELS[level].answer.toLowerCase().replace(/[^a-z0-9]/g, '')) {
      setError(false);
      if (level < LEVELS.length - 1) {
        setLevel(l => l + 1);
        setGuess('');
      } else {
        setWon(true);
        setDiscount(10);
      }
    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
    }
  };

  const closeGame = () => setActiveGame(null);

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#FFB6C1]">
      <button onClick={closeGame} className="absolute top-6 right-6 w-10 h-10 bg-white/30 rounded-full flex items-center justify-center text-pink-900 transition hover:bg-white/50">
        <X className="w-5 h-5" />
      </button>

      <div className="w-full max-w-sm">
        {!won ? (
          <div className="bg-white p-8 rounded-[2rem] shadow-2xl text-center border-4 border-pink-300">
            <Smile className="w-12 h-12 text-pink-500 mx-auto mb-4" />
            <h2 className="text-2xl font-black italic uppercase text-gray-800 mb-1">Emoji Decoder</h2>
            <p className="text-sm font-bold text-gray-400 mb-6">Level {level + 1} of {LEVELS.length}</p>
            
            <div className="bg-gray-100 rounded-2xl py-8 mb-6">
              <span className="text-6xl tracking-widest">{LEVELS[level].emojis}</span>
            </div>

            <form onSubmit={handleSubmit}>
              <motion.input
                animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
                type="text"
                value={guess}
                onChange={e => setGuess(e.target.value)}
                placeholder="Guess the movie..."
                className={`w-full p-4 rounded-xl text-center font-bold mb-4 outline-none border-2 focus:border-pink-500 ${error ? 'border-red-500' : 'border-gray-200'}`}
                autoFocus
              />
              <button type="submit" className="w-full bg-pink-500 text-white font-bold uppercase tracking-widest p-4 rounded-xl shadow-lg hover:bg-pink-600 transition">
                Check
              </button>
            </form>
          </div>
        ) : (
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white p-8 rounded-[2rem] text-center shadow-2xl">
            <Trophy className="w-16 h-16 mx-auto text-pink-500 mb-4" />
            <h2 className="text-3xl font-black italic uppercase mb-2">Movie Buff!</h2>
            <p className="font-bold text-gray-500 mb-6">You got a 10% discount!</p>
            <button onClick={closeGame} className="w-full bg-pink-500 text-white font-bold uppercase py-4 rounded-xl shadow-lg">Claim</button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

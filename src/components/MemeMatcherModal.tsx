import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Ghost, Trophy } from 'lucide-react';
import { useStore } from '../store';

const EMOJIS = ['🤡', '💀', '😭', '💅', '🗿', '🤌'];

export function MemeMatcherModal() {
  const { activeGame, setActiveGame, setDiscount } = useStore();
  const [cards, setCards] = useState<{emoji: string, id: number, flipped: boolean, matched: boolean}[]>([]);
  const [flippedIndex, setFlippedIndex] = useState<number[]>([]);
  const [matches, setMatches] = useState(0);

  useEffect(() => {
    if (activeGame !== 'memematcher') return;
    const shuffled = [...EMOJIS, ...EMOJIS]
      .sort(() => Math.random() - 0.5)
      .map((emoji, idx) => ({ emoji, id: idx, flipped: false, matched: false }));
    setCards(shuffled);
  }, [activeGame]);

  const handleCardClick = (index: number) => {
    if (flippedIndex.length >= 2 || cards[index].flipped || cards[index].matched) return;
    
    const newCards = [...cards];
    newCards[index].flipped = true;
    setCards(newCards);
    
    const newFlipped = [...flippedIndex, index];
    setFlippedIndex(newFlipped);

    if (newFlipped.length === 2) {
      if (newCards[newFlipped[0]].emoji === newCards[newFlipped[1]].emoji) {
        setTimeout(() => {
          const matchedCards = [...newCards];
          matchedCards[newFlipped[0]].matched = true;
          matchedCards[newFlipped[1]].matched = true;
          setCards(matchedCards);
          setFlippedIndex([]);
          setMatches(m => m + 1);
          if (matches + 1 === EMOJIS.length) {
            setDiscount(15);
          }
        }, 500);
      } else {
        setTimeout(() => {
          const resetCards = [...newCards];
          resetCards[newFlipped[0]].flipped = false;
          resetCards[newFlipped[1]].flipped = false;
          setCards(resetCards);
          setFlippedIndex([]);
        }, 1000);
      }
    }
  };

  const closeGame = () => setActiveGame(null);

  if (activeGame !== 'memematcher') return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#B19CD9]">
      <div className="absolute top-6 right-6">
        <button onClick={closeGame} className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="w-full max-w-md">
        {matches === EMOJIS.length ? (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white p-8 rounded-3xl text-center shadow-2xl">
            <Trophy className="w-16 h-16 mx-auto text-purple-500 mb-4" />
            <h2 className="text-3xl font-black italic uppercase mb-2">Memory God</h2>
            <p className="font-bold text-gray-500 mb-6">Enjoy your 15% discount!</p>
            <button onClick={closeGame} className="w-full bg-purple-600 text-white font-bold uppercase py-4 rounded-xl shadow-lg">Claim</button>
          </motion.div>
        ) : (
          <div className="bg-white/10 p-6 rounded-3xl backdrop-blur-md border border-white/20 shadow-2xl">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Ghost className="w-8 h-8 text-white" />
              <h2 className="text-2xl font-black italic uppercase text-white tracking-widest">Meme Match</h2>
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              {cards.map((card, idx) => (
                <button
                  key={idx}
                  onClick={() => handleCardClick(idx)}
                  className={`aspect-square rounded-2xl flex items-center justify-center text-5xl transition-all duration-300 ${card.flipped || card.matched ? 'bg-white shadow-inner rotate-y-180' : 'bg-purple-800 shadow-lg'}`}
                >
                  <span className={card.flipped || card.matched ? 'opacity-100' : 'opacity-0'}>
                    {card.emoji}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

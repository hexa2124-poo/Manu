import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trophy, MousePointerClick, RefreshCcw } from 'lucide-react';
import { useStore } from '../store';

export function TapFastModal() {
  const { activeGame, setActiveGame, setDiscount } = useStore();
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10); // 10 seconds
  const [started, setStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    if (activeGame !== 'tapfast') return;

    if (started && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (started && timeLeft === 0) {
      setGameOver(true);
      setStarted(false);
      
      // Award discount based on score
      if (score >= 60) {
        setDiscount(20);
      } else if (score >= 40) {
        setDiscount(10);
      } else if (score >= 20) {
        setDiscount(5);
      }
    }
  }, [started, timeLeft, activeGame, score, setDiscount]);

  const handleTap = () => {
    if (!started && !gameOver) {
      setStarted(true);
    }
    if (started) {
      setScore(s => s + 1);
    }
  };

  const resetGame = () => {
    setScore(0);
    setTimeLeft(10);
    setStarted(false);
    setGameOver(false);
  };

  const closeGame = () => {
    setActiveGame(null);
    resetGame();
  };

  if (activeGame !== 'tapfast') return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#8B1E2D]">
      <div className="absolute top-6 right-6 flex items-center gap-4">
        <button onClick={closeGame} className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="w-full max-w-sm flex flex-col items-center">
        <h2 className="text-3xl font-display italic font-bold text-white mb-2 tracking-widest uppercase">Tap Titans</h2>
        <p className="text-white/80 mb-8 font-mono text-xs uppercase text-center w-3/4 leading-relaxed">
          Tap as fast as you can for 10 seconds. Score 60+ for <span className="text-[#C89B3C] font-bold">20% OFF</span>!
        </p>

        {/* Game Stats */}
        <div className="flex gap-4 mb-8 w-full">
          <div className="flex-1 bg-white/10 p-4 rounded-2xl flex flex-col items-center justify-center backdrop-blur-sm border border-white/20">
            <span className="text-white/60 text-[10px] font-bold uppercase tracking-widest mb-1">Time Left</span>
            <span className="text-3xl font-display font-bold text-white">{timeLeft}s</span>
          </div>
          <div className="flex-1 bg-white/10 p-4 rounded-2xl flex flex-col items-center justify-center backdrop-blur-sm border border-white/20">
            <span className="text-white/60 text-[10px] font-bold uppercase tracking-widest mb-1">Score</span>
            <span className="text-3xl font-display font-bold text-[#C89B3C]">{score}</span>
          </div>
        </div>

        {/* Tap Area */}
        <button
          onClick={handleTap}
          disabled={gameOver}
          className="w-full aspect-square bg-[#1a1a1a] rounded-[3rem] shadow-2xl flex flex-col items-center justify-center active:scale-95 transition-transform disabled:opacity-50 disabled:active:scale-100 border-4 border-white/5 relative overflow-hidden"
        >
          <div className="absolute inset-0 border-8 border-[#C89B3C]/20 rounded-full blur-xl pointer-events-none scale-150" />
          <MousePointerClick className="w-20 h-20 text-white mb-4" />
          <span className="text-white font-display font-bold uppercase tracking-widest text-xl">
            {!started && !gameOver ? 'Tap to Start!' : 'TAP!'}
          </span>
        </button>

        {/* Game Over UI */}
        <AnimatePresence>
          {gameOver && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute inset-x-4 bottom-4 bg-white rounded-3xl p-6 text-center shadow-2xl z-20"
            >
              {score >= 20 ? (
                <>
                  <Trophy className="w-12 h-12 text-[#C89B3C] mx-auto mb-4" />
                  <h3 className="text-2xl font-display italic font-bold text-[#1a1a1a] mb-2 uppercase tracking-tight">Amazing Speed!</h3>
                  <p className="text-[#8B1E2D] font-bold text-sm uppercase tracking-widest font-mono mb-6">
                    {score >= 60 ? '20%' : score >= 40 ? '10%' : '5%'} Discount Applied
                  </p>
                </>
              ) : (
                <>
                  <h3 className="text-2xl font-display italic font-bold text-[#1a1a1a] mb-2 uppercase tracking-tight">Too Slow</h3>
                  <p className="text-[#1a1a1a]/60 text-sm mb-6">You only got {score} taps. Try faster!</p>
                </>
              )}

              <div className="flex gap-4">
                <button 
                  onClick={resetGame}
                  className="flex-1 bg-[#F8F5EE] text-[#1a1a1a] border border-[#1a1a1a]/10 font-bold uppercase tracking-widest text-xs px-6 py-4 rounded-full flex items-center justify-center gap-2 hover:bg-gray-100 transition"
                >
                  <RefreshCcw className="w-4 h-4" />
                  Retry
                </button>
                {score >= 20 && (
                  <button 
                    onClick={closeGame}
                    className="flex-1 bg-[#8B1E2D] text-white font-bold uppercase tracking-widest text-xs px-6 py-4 rounded-full shadow-lg"
                  >
                    Claim
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

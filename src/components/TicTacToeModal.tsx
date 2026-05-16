import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trophy, RefreshCcw } from 'lucide-react';
import { useStore } from '../store';

export function TicTacToeModal() {
  const { activeGame, setActiveGame, setDiscount } = useStore();
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState<string | null>(null);
  const [isDraw, setIsDraw] = useState(false);

  useEffect(() => {
    if (activeGame !== 'tictactoe') return;
    
    // Check for winner
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
      [0, 4, 8], [2, 4, 6] // diagonals
    ];
    
    let currentWinner = null;
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        currentWinner = board[a];
        break;
      }
    }
    
    if (currentWinner) {
      setWinner(currentWinner);
      if (currentWinner === 'X') {
        setDiscount(10); // 10% discount for winning
      }
    } else if (!board.includes(null)) {
      setIsDraw(true);
    } else if (!isXNext && !currentWinner) {
      // AI Move
      const timer = setTimeout(() => {
        const availableMoves = board.map((val, idx) => val === null ? idx : null).filter(val => val !== null) as number[];
        if (availableMoves.length > 0) {
          const randomMove = availableMoves[Math.floor(Math.random() * availableMoves.length)];
          const newBoard = [...board];
          newBoard[randomMove] = 'O';
          setBoard(newBoard);
          setIsXNext(true);
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [board, isXNext, activeGame, setDiscount]);

  const handleBoxClick = (index: number) => {
    if (board[index] || winner || isDraw || !isXNext) return;

    const newBoard = [...board];
    newBoard[index] = 'X';
    setBoard(newBoard);
    setIsXNext(false);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
    setIsDraw(false);
  };

  const closeGame = () => {
    setActiveGame(null);
    resetGame();
  };

  if (activeGame !== 'tictactoe') return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#1a1a1a]">
      <div className="absolute top-6 right-6 flex items-center gap-4">
        <button onClick={closeGame} className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="w-full max-w-sm flex flex-col items-center">
        <h2 className="text-3xl font-display italic font-bold text-white mb-2 tracking-widest uppercase">Tic Tac Toe</h2>
        <p className="text-white/60 mb-8 font-mono text-xs uppercase text-center">Beat the AI to win 10% discount!</p>

        {/* Board */}
        <div className="w-full bg-white/5 p-4 rounded-3xl mb-8 backdrop-blur-sm border border-white/10">
          <div className="grid grid-cols-3 gap-3">
            {board.map((cell, index) => (
              <button
                key={index}
                onClick={() => handleBoxClick(index)}
                disabled={cell !== null || winner !== null || isDraw || !isXNext}
                className="aspect-square bg-white/10 rounded-2xl flex items-center justify-center text-5xl font-display font-bold text-white hover:bg-white/20 transition-colors disabled:opacity-100"
              >
                {cell === 'X' ? (
                  <span className="text-[#87A96B]">X</span>
                ) : cell === 'O' ? (
                  <span className="text-[#8B1E2D]">O</span>
                ) : null}
              </button>
            ))}
          </div>
        </div>

        {/* Game Over UI */}
        <AnimatePresence>
          {(winner || isDraw) && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full bg-white rounded-3xl p-6 text-center"
            >
              {winner === 'X' ? (
                <>
                  <Trophy className="w-12 h-12 text-[#C89B3C] mx-auto mb-4" />
                  <h3 className="text-2xl font-display italic font-bold text-[#1a1a1a] mb-2 uppercase tracking-tight">You Won!</h3>
                  <p className="text-[#87A96B] font-bold text-sm uppercase tracking-widest font-mono mb-6">10% Discount Applied</p>
                </>
              ) : winner === 'O' ? (
                <>
                  <h3 className="text-2xl font-display italic font-bold text-[#1a1a1a] mb-2 uppercase tracking-tight">You Lost</h3>
                  <p className="text-[#1a1a1a]/60 text-sm mb-6">Better luck next time!</p>
                </>
              ) : (
                <>
                  <h3 className="text-2xl font-display italic font-bold text-[#1a1a1a] mb-2 uppercase tracking-tight">It's a Draw!</h3>
                  <p className="text-[#1a1a1a]/60 text-sm mb-6">Give it another try.</p>
                </>
              )}

              <div className="flex gap-4">
                <button 
                  onClick={resetGame}
                  className="flex-1 bg-[#F8F5EE] text-[#1a1a1a] border border-[#1a1a1a]/10 font-bold uppercase tracking-widest text-xs px-6 py-4 rounded-full flex items-center justify-center gap-2 hover:bg-gray-100 transition"
                >
                  <RefreshCcw className="w-4 h-4" />
                  Play Again
                </button>
                {winner === 'X' && (
                  <button 
                    onClick={closeGame}
                    className="flex-1 bg-[#87A96B] text-white font-bold uppercase tracking-widest text-xs px-6 py-4 rounded-full shadow-lg"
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

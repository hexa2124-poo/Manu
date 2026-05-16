import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Activity, Hash, MousePointerClick, Zap, Ghost, Smile, Shirt, Music, LayoutGrid, Sparkles, MessageCircle } from 'lucide-react';
import { useStore } from '../store';
import { SnakeGameModal } from './SnakeGameModal';
import { TicTacToeModal } from './TicTacToeModal';
import { TapFastModal } from './TapFastModal';
import { RizzQuizModal } from './RizzQuizModal';
import { MemeMatcherModal } from './MemeMatcherModal';
import { EmojiDecoderModal } from './EmojiDecoderModal';
import { FitCheckModal } from './FitCheckModal';
import { TikTokTriviaModal } from './TikTokTriviaModal';
import { BrainRotBingoModal } from './BrainRotBingoModal';
import { AuraScannerModal } from './AuraScannerModal';
import { SlangGuesserModal } from './SlangGuesserModal';

const GAMES = [
  { id: 'snake', name: 'Hungry Snake', icon: Activity, color: 'bg-green-100 text-green-600', active: true },
  { id: 'tictactoe', name: 'Tic Tac Toe', icon: Hash, color: 'bg-blue-100 text-blue-600', active: true },
  { id: 'tapfast', name: 'Tap Titans', icon: MousePointerClick, color: 'bg-red-100 text-red-600', active: true },
  { id: 'rizzquiz', name: 'Rizz Quiz', icon: Zap, color: 'bg-yellow-100 text-yellow-600', active: true },
  { id: 'memematcher', name: 'Meme Matcher', icon: Ghost, color: 'bg-purple-100 text-purple-600', active: true },
  { id: 'emojidecoder', name: 'Emoji Decoder', icon: Smile, color: 'bg-pink-100 text-pink-600', active: true },
  { id: 'fitcheck', name: 'Fit Check', icon: Shirt, color: 'bg-cyan-100 text-cyan-600', active: true },
  { id: 'tiktoktrivia', name: 'TikTok Trivia', icon: Music, color: 'bg-rose-100 text-rose-600', active: true },
  { id: 'brainrotbingo', name: 'Brain Rot Bingo', icon: LayoutGrid, color: 'bg-indigo-100 text-indigo-600', active: true },
  { id: 'aurascanner', name: 'Aura Scanner', icon: Sparkles, color: 'bg-amber-100 text-amber-600', active: true },
  { id: 'slangguesser', name: 'Slang Guesser', icon: MessageCircle, color: 'bg-emerald-100 text-emerald-600', active: true },
];

export function GameCenterModal() {
  const { isGameCenterOpen, setGameCenterOpen, activeGame, setActiveGame, setSnakeGameOpen } = useStore();

  if (!isGameCenterOpen) return null;

  const handleGameSelect = (gameId: string, active: boolean) => {
    if (!active) {
      alert("Coming soon!");
      return;
    }
    
    if (gameId === 'snake') {
      setGameCenterOpen(false);
      setSnakeGameOpen(true);
      return;
    }
    
    setActiveGame(gameId);
  };

  return (
    <>
      <AnimatePresence>
        {isGameCenterOpen && !activeGame && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setGameCenterOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-3xl w-full max-w-md shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="p-6 text-center border-b border-[#1a1a1a]/5 bg-[#1a1a1a] text-white relative shrink-0">
                <button 
                  onClick={() => setGameCenterOpen(false)}
                  className="absolute top-4 right-4 w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition"
                >
                  <X className="w-4 h-4" />
                </button>
                <h2 className="text-2xl font-display italic font-bold uppercase tracking-widest mt-2">Game Center</h2>
                <p className="text-white/60 text-xs mt-1 font-mono">PLAY AND WIN REWARDS</p>
              </div>

              {/* Grid Content */}
              <div className="p-6 overflow-y-auto">
                <div className="grid grid-cols-3 gap-4">
                  {GAMES.map((game) => {
                    const Icon = game.icon;
                    return (
                      <button
                        key={game.id}
                        onClick={() => handleGameSelect(game.id, game.active)}
                        className={`flex flex-col items-center gap-2 group ${!game.active ? 'opacity-50 grayscale' : ''}`}
                      >
                        <div className={`w-20 h-20 rounded-2xl flex items-center justify-center ${game.color} shadow-sm group-hover:scale-105 transition-transform group-active:scale-95 border-2 border-transparent ${game.active ? 'group-hover:border-current' : ''}`}>
                          <Icon className="w-10 h-10" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#1a1a1a]/80 text-center leading-tight">
                          {game.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
      {activeGame === 'tictactoe' && <TicTacToeModal />}
      {activeGame === 'tapfast' && <TapFastModal />}
      {activeGame === 'rizzquiz' && <RizzQuizModal />}
      {activeGame === 'memematcher' && <MemeMatcherModal />}
      {activeGame === 'emojidecoder' && <EmojiDecoderModal />}
      {activeGame === 'fitcheck' && <FitCheckModal />}
      {activeGame === 'tiktoktrivia' && <TikTokTriviaModal />}
      {activeGame === 'brainrotbingo' && <BrainRotBingoModal />}
      {activeGame === 'aurascanner' && <AuraScannerModal />}
      {activeGame === 'slangguesser' && <SlangGuesserModal />}
    </>
  );
}

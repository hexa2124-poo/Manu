import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Gift, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { useStore } from '../store';
import { cn } from '../lib/utils';

// Constants
const GRID_SIZE = 20;
const INITIAL_SPEED = 200;
const SPEED_INCREMENT = 5;
const MIN_SPEED = 50;

type Point = { x: number; y: number };
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

const generateFood = (snake: Point[]): Point => {
  let newFood: Point;
  while (true) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE)
    };
    // Check if food spawns on snake
    const onSnake = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
    if (!onSnake) break;
  }
  return newFood;
};

export function SnakeGameModal() {
  const { isSnakeGameOpen, setSnakeGameOpen, setDiscount, setPromoCode, discount } = useStore();

  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }, { x: 10, y: 11 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>('UP');
  const [nextDirection, setNextDirection] = useState<Direction>('UP'); // To prevent 180 turn in single tick
  const [isPlaying, setIsPlaying] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [wonDiscount, setWonDiscount] = useState<{ amount: number, code: string } | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastUpdateRef = useRef<number>(0);
  const requestRef = useRef<number>();

  useEffect(() => {
    if (isSnakeGameOpen) {
      resetGame();
    }
  }, [isSnakeGameOpen]);

  const [showInstructions, setShowInstructions] = useState(true);

  // Input Handling
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPlaying) return;
      e.preventDefault();
      switch (e.key) {
        case 'ArrowUp':
          if (direction !== 'DOWN') setNextDirection('UP');
          break;
        case 'ArrowDown':
          if (direction !== 'UP') setNextDirection('DOWN');
          break;
        case 'ArrowLeft':
          if (direction !== 'RIGHT') setNextDirection('LEFT');
          break;
        case 'ArrowRight':
          if (direction !== 'LEFT') setNextDirection('RIGHT');
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, isPlaying]);

  // Touch handling for mobile navigation
  const touchStartRef = useRef<{ x: number, y: number } | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY
    };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStartRef.current || !isPlaying) return;
    
    const touchEnd = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY
    };
    
    const dx = touchEnd.x - touchStartRef.current.x;
    const dy = touchEnd.y - touchStartRef.current.y;
    
    // Determine swipe direction
    if (Math.abs(dx) > Math.abs(dy)) {
      if (Math.abs(dx) > 30) { // Threshold
        if (dx > 0 && direction !== 'LEFT') setNextDirection('RIGHT');
        else if (dx < 0 && direction !== 'RIGHT') setNextDirection('LEFT');
        touchStartRef.current = null; // Reset to avoid multiple triggers
      }
    } else {
      if (Math.abs(dy) > 30) {
        if (dy > 0 && direction !== 'UP') setNextDirection('DOWN');
        else if (dy < 0 && direction !== 'DOWN') setNextDirection('UP');
        touchStartRef.current = null;
      }
    }
  };

  const handleTouchEnd = () => {
    touchStartRef.current = null;
  };

  // Game Loop
  const update = useCallback((time: number) => {
    if (!isPlaying) return;

    if (time - lastUpdateRef.current > speed) {
      setSnake(prevSnake => {
        const head = { ...prevSnake[0] };
        
        // Use next direction for current tick to avoid quick double-turns crashing into self
        setDirection(nextDirection);

        switch (nextDirection) {
          case 'UP': head.y -= 1; break;
          case 'DOWN': head.y += 1; break;
          case 'LEFT': head.x -= 1; break;
          case 'RIGHT': head.x += 1; break;
        }

        // Check Wall Collision
        if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
          handleGameOver(score);
          return prevSnake;
        }

        // Check Self Collision
        if (prevSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
          handleGameOver(score);
          return prevSnake;
        }

        const newSnake = [head, ...prevSnake];

        // Check Food Collision
        if (head.x === food.x && head.y === food.y) {
          playSound('beep');
          setScore(s => s + 10);
          setSpeed(s => Math.max(MIN_SPEED, s - SPEED_INCREMENT));
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop(); // Remove tail
        }

        return newSnake;
      });
      lastUpdateRef.current = time;
    }
    
    requestRef.current = requestAnimationFrame(update);
  }, [isPlaying, nextDirection, food, speed, score]);

  useEffect(() => {
    if (isPlaying) {
      requestRef.current = requestAnimationFrame(update);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isPlaying, update]);

  // Audio Context
  const playSound = (type: 'beep' | 'lose' | 'win') => {
    if (!soundEnabled) return;
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      if (type === 'beep') {
        osc.frequency.value = 800;
        osc.type = 'square';
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.1);
      } else if (type === 'lose') {
        osc.frequency.value = 150;
        osc.type = 'sawtooth';
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.5);
      } else {
        // win
        osc.frequency.setValueAtTime(400, ctx.currentTime);
        osc.frequency.setValueAtTime(600, ctx.currentTime + 0.1);
        osc.frequency.setValueAtTime(800, ctx.currentTime + 0.2);
        osc.type = 'square';
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.4);
      }
    } catch(e) {
      // Ignore audio errors
    }
  };

  const handleGameOver = (finalScore: number) => {
    setIsPlaying(false);
    setIsGameOver(true);
    
    // Determine discount
    let earnedDiscount = 0;
    if (finalScore >= 200) earnedDiscount = 25;
    else if (finalScore >= 100) earnedDiscount = 15;
    else if (finalScore >= 30) earnedDiscount = 10;
    else if (finalScore > 0) earnedDiscount = 5;
    
    if (earnedDiscount > discount) { // Only apply if it's better than current
      playSound('win');
      const code = `SNAKE${earnedDiscount}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
      setWonDiscount({ amount: earnedDiscount, code });
      setDiscount(earnedDiscount);
      setPromoCode(code);
    } else {
      playSound('lose');
      setWonDiscount(null);
    }
  };

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }, { x: 10, y: 11 }]);
    setFood(generateFood([{ x: 10, y: 10 }, { x: 10, y: 11 }]));
    setDirection('UP');
    setNextDirection('UP');
    setScore(0);
    setSpeed(INITIAL_SPEED);
    setIsGameOver(false);
    setWonDiscount(null);
    setIsPlaying(true);
  };

  // Rendering logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Nokia 3310 theme colors
    const bgColor = '#87A96B'; // LCD Green
    const fgColor = '#1A2A1A'; // Dark LCD Pixel

    const pxSize = canvas.width / GRID_SIZE;

    // Fill background
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid (faint)
    ctx.strokeStyle = '#1A2A1A22';
    ctx.lineWidth = 1;
    for(let i=0; i<GRID_SIZE; i++) {
      for(let j=0; j<GRID_SIZE; j++) {
        // Leave a 1px gap for LCD effect? Maybe too noisy
      }
    }

    // Draw Food
    ctx.fillStyle = fgColor;
    // Nokia food is often an apple or just a dark square. Let's make it a square with a hollow center
    const fx = food.x * pxSize;
    const fy = food.y * pxSize;
    ctx.fillRect(fx + 2, fy + 2, pxSize - 4, pxSize - 4);
    ctx.fillStyle = bgColor;
    ctx.fillRect(fx + Math.floor(pxSize/2) - 1, fy + Math.floor(pxSize/2) - 1, 2, 2);

    // Draw Snake
    ctx.fillStyle = fgColor;
    snake.forEach((segment, index) => {
      const x = segment.x * pxSize;
      const y = segment.y * pxSize;
      
      // Draw pixel square
      ctx.fillRect(x + 1, y + 1, pxSize - 2, pxSize - 2);
    });

  }, [snake, food]);

  if (!isSnakeGameOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-[#1e293b] rounded-[3rem] w-full max-w-[300px] overflow-hidden flex flex-col shadow-[inset_-4px_-8px_16px_rgba(0,0,0,0.4),0_20px_40px_rgba(0,0,0,0.5)] border-[6px] border-[#0f172a] relative pb-6 pt-8 px-5"
        >
          {/* Earpiece */}
          <div className="w-16 h-1.5 bg-[#0f172a] rounded-full mx-auto mb-6 shadow-inner opacity-80" />

          {/* Close Game Button (Hidden as phone power button at top right) */}
          <button 
            onClick={() => setSnakeGameOpen(false)}
            className="absolute top-4 right-4 w-6 h-6 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Screen Bezel */}
          <div className="bg-[#475569] p-3 rounded-2xl shadow-[inset_0_4px_10px_rgba(0,0,0,0.5)] border-2 border-[#334155] relative mb-6">
            
            {/* LCD Screen */}
            <div className="bg-[#87A96B] rounded border-4 border-[#87A96B] shadow-[inset_0_0_15px_rgba(0,0,0,0.3)] relative overflow-hidden">
              {/* Score Display (LCD style) */}
              <div className="absolute top-2 right-2 text-[#1A2A1A] font-mono text-xs z-10 pointer-events-none font-bold" style={{ textShadow: '0 0 1px #87A96B' }}>
                {String(score).padStart(4, '0')}
              </div>
              
              <canvas 
                ref={canvasRef}
                width={240}
                height={240}
                className="w-full h-auto aspect-square touch-none image-pixelated"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              />
              
              {/* Overlays */}
              {showInstructions && (!isPlaying || isGameOver) && (
                <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#87A96B]/90 backdrop-blur-[2px] p-4 text-center">
                  <div className="bg-[#1A2A1A] text-[#87A96B] p-4 rounded-lg shadow-2xl relative w-full border-2 border-[#1A2A1A]">
                    <button 
                      onClick={() => setShowInstructions(false)}
                      className="absolute top-1 right-1 w-6 h-6 flex items-center justify-center text-[#87A96B] hover:bg-white/10 rounded-full"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <h3 className="font-bold mb-2 font-mono uppercase text-[#87A96B]">How to Play</h3>
                    <ul className="text-left font-mono text-[10px] space-y-1 mb-3 opacity-90 leading-tight">
                      <li>• Swipe to move</li>
                      <li>• Or use keys 2, 4, 6, 8</li>
                      <li>• Eat apples for discounts</li>
                      <li>• Don't hit walls or your tail</li>
                    </ul>
                    <button 
                      onClick={() => setShowInstructions(false)}
                      className="bg-[#87A96B] text-[#1A2A1A] px-4 py-1.5 rounded-sm font-bold opacity-90 active:opacity-100 font-mono text-[10px] w-full"
                    >
                      GOT IT
                    </button>
                  </div>
                </div>
              )}

              {!isPlaying && !isGameOver && (
                <div className="absolute inset-0 flex items-center justify-center bg-[#87A96B]/80 backdrop-blur-[1px]">
                  <div className="text-center p-2">
                    <Gift className="w-6 h-6 text-[#1A2A1A] mx-auto mb-2 opacity-80" />
                    <button 
                      onClick={resetGame}
                      className="bg-[#1A2A1A] text-[#87A96B] px-4 py-1.5 rounded-sm font-bold opacity-90 active:opacity-100 font-mono text-xs border border-[#1A2A1A]"
                    >
                      START
                    </button>
                    <button onClick={() => setShowInstructions(true)} className="block mx-auto mt-2 text-[#1A2A1A] font-mono font-bold text-[9px] underline">Instructions</button>
                  </div>
                </div>
              )}

              {isGameOver && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-2 bg-[#87A96B]/90 backdrop-blur-[1px]">
                    <h3 className="font-bold text-base mb-1 font-mono uppercase text-[#1A2A1A]">Game Over</h3>
                    <p className="font-mono text-[10px] mb-2 font-bold opacity-80 text-[#1A2A1A]">Score: {score}</p>
                    
                    {wonDiscount ? (
                      <div className="bg-[#1A2A1A] text-[#87A96B] p-2 rounded-sm mb-2 shadow-xl w-full text-center">
                        <p className="text-[9px] font-bold uppercase whitespace-nowrap opacity-80">You Found</p>
                        <p className="text-xl font-bold font-mono tracking-tighter leading-none my-1">{wonDiscount.amount}% OFF</p>
                        <p className="text-[8px] font-mono tracking-widest break-all">CODE: {wonDiscount.code}</p>
                      </div>
                    ) : (
                      <div className="bg-[#1A2A1A]/10 p-2 rounded-sm mb-2 border border-[#1A2A1A]/20 w-full text-center">
                        <p className="text-[10px] font-mono font-bold leading-tight text-[#1A2A1A]">Needs 30 pts<br/>for coupon!</p>
                      </div>
                    )}
                    
                    <button 
                      onClick={resetGame}
                      className="flex items-center gap-1 bg-[#1A2A1A] text-[#87A96B] px-3 py-1 rounded-sm font-bold opacity-90 active:opacity-100 font-mono text-[10px] mb-1 uppercase"
                    >
                      <RotateCcw className="w-3 h-3" /> Retry
                    </button>
                    {wonDiscount && (
                       <button onClick={() => setSnakeGameOpen(false)} className="text-[#1A2A1A] font-mono font-bold text-[9px] underline mt-1">Keep code</button>
                    )}
                    <button onClick={() => setShowInstructions(true)} className="text-[#1A2A1A] font-mono font-bold text-[9px] underline mt-2">Instructions</button>
                </div>
              )}
            </div>
            
            {/* Nokia Brand placeholder */}
            <div className="text-center mt-2">
              <span className="text-[#0f172a] font-display font-black tracking-widest text-[10px] opacity-40 uppercase">NOKIA</span>
            </div>
          </div>
          
          {/* Keypad */}
          <div className="px-2 pb-2">
            {/* Top row soft keys */}
            <div className="flex justify-between items-center mb-4 px-2">
              <button 
                className="w-12 h-6 bg-[#334155] rounded-[100%] rounded-b-none border-t-2 border-l border-white/10 shadow-[0_4px_0_#0f172a] active:translate-y-1 active:shadow-none"
                onClick={resetGame}
              />
              <div className="w-16 h-12 bg-[#334155] rounded-full border border-white/5 shadow-[0_4px_0_#0f172a] flex items-center justify-center active:translate-y-1 active:shadow-none relative">
                 <div className="w-8 h-6 bg-[#0f172a]/20 rounded-full flex gap-1 items-center justify-center pointer-events-none">
                    <div className="w-1 h-1 bg-[#0f172a]/50 rounded-full" />
                    <div className="w-1 h-1 bg-[#0f172a]/50 rounded-full" />
                 </div>
              </div>
              <button 
                className="w-12 h-6 bg-[#334155] rounded-[100%] rounded-b-none border-t-2 border-r border-white/10 shadow-[0_4px_0_#0f172a] active:translate-y-1 active:shadow-none"
                onClick={() => setSoundEnabled(!soundEnabled)}
              />
            </div>
            
            {/* Number pad */}
            <div className="grid grid-cols-3 gap-x-4 gap-y-3 px-4 relative">
              {[
                { n: '1', l: '' }, { n: '2', l: 'abc', cb: () => setNextDirection('UP') }, { n: '3', l: 'def' },
                { n: '4', l: 'ghi', cb: () => setNextDirection('LEFT') }, { n: '5', l: 'jkl' }, { n: '6', l: 'mno', cb: () => setNextDirection('RIGHT') },
                { n: '7', l: 'pqrs' }, { n: '8', l: 'tuv', cb: () => setNextDirection('DOWN') }, { n: '9', l: 'wxyz' },
                { n: '*', l: '' }, { n: '0', l: ' ' }, { n: '#', l: '' }
              ].map((btn, i) => (
                <button 
                  key={i} 
                  className="bg-[#cbd5e1] hover:bg-[#e2e8f0] text-[#0f172a] rounded-full h-8 flex flex-col items-center justify-center font-bold text-sm leading-none border-t-2 border-white shadow-[0_3px_0_#64748b] active:translate-y-1 active:shadow-none transition-transform"
                  onClick={btn.cb}
                >
                  <span>{btn.n}</span>
                  {btn.l && <span className="text-[6px] tracking-widest uppercase opacity-60 font-mono mt-0.5">{btn.l}</span>}
                </button>
              ))}
              
              {/* Invisible D-pad overlay for easier clicking on mobile without precision */}
              <div className="absolute inset-0 grid grid-cols-3 grid-rows-4 pointer-events-none">
                  {/* We can bind onClicks directly to the buttons */}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

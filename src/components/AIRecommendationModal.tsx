import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Send, Loader2, Heart, Zap, Coffee, Ghost } from 'lucide-react';
import { useStore } from '../store';
import { mockMenu } from '../data/mockData';

const VIBES = [
  { id: 'party', label: 'Party Mode', icon: '🥳', mood: 'party' },
  { id: 'study', label: 'Study Grind', icon: '📚', mood: 'studying' },
  { id: 'chill', label: 'Chill Vibe', icon: '🌿', mood: 'chill and relaxed' },
  { id: 'sleepy', label: 'No Sleep', icon: '😴', mood: 'sleepy but need focus' },
  { id: 'breakup', label: 'Heartbreak', icon: '💔', mood: 'sad and need comfort food' },
  { id: 'gym', label: 'Gym Bro', icon: '💪', mood: 'healthy and protein rich' },
];

export function AIRecommendationModal() {
  const { 
    isAIRecommendationOpen, 
    setAIRecommendationOpen, 
    aiRecommendations, 
    setAIRecommendations,
    addToCart,
    setCartOpen
  } = useStore();
  
  const [loading, setLoading] = useState(false);
  const [selectedVibe, setSelectedVibe] = useState<string | null>(null);

  if (!isAIRecommendationOpen) return null;

  const handleVibeCheck = async (mood: string, vibeId: string) => {
    setSelectedVibe(vibeId);
    setLoading(true);
    try {
      const response = await fetch('/api/ai/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mood, menu: mockMenu }),
      });
      const data = await response.json();
      setAIRecommendations(data);
    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (itemId: string) => {
    const item = mockMenu.find(i => i.id === itemId);
    if (item) {
      addToCart({
        ...item,
        cartId: Math.random().toString(36).substring(7),
        quantity: 1,
        selectedVariants: {},
        selectedAddons: [],
      });
      setAIRecommendationOpen(false);
      setCartOpen(true);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setAIRecommendationOpen(false)}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />
        
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-white rounded-3xl w-full max-w-lg shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="p-6 bg-gradient-to-br from-[#8B1E2D] to-[#5a131d] text-white relative shrink-0">
            <button 
              onClick={() => setAIRecommendationOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="w-5 h-5 text-amber-300" />
              <h2 className="text-xl font-display italic font-bold uppercase tracking-tight">AI Vibe Check</h2>
            </div>
            <p className="text-white/70 text-xs font-mono">LET THE AI DECIDE YOUR NEXT MEAL FR FR</p>
          </div>

          <div className="p-6 overflow-y-auto">
            {!aiRecommendations.length || selectedVibe === null ? (
              <div>
                <h3 className="text-lg font-bold mb-4 text-[#1a1a1a]">How's the vibe today?</h3>
                <div className="grid grid-cols-2 gap-3">
                  {VIBES.map((vibe) => (
                    <button
                      key={vibe.id}
                      onClick={() => handleVibeCheck(vibe.mood, vibe.id)}
                      disabled={loading}
                      className="flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-gray-100 hover:border-[#8B1E2D]/30 hover:bg-[#8B1E2D]/5 transition group disabled:opacity-50"
                    >
                      <span className="text-3xl mb-2 group-hover:scale-125 transition-transform">{vibe.icon}</span>
                      <span className="text-sm font-bold text-[#1a1a1a]">{vibe.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {loading && (
              <div className="py-12 flex flex-col items-center justify-center">
                <Loader2 className="w-12 h-12 text-[#8B1E2D] animate-spin mb-4" />
                <p className="font-mono text-sm font-bold animate-pulse">COOKING UP SOME RECS... 🧠🍳</p>
              </div>
            )}

            {!loading && aiRecommendations.length > 0 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-display italic font-bold text-[#1a1a1a] uppercase">Chef Gemini Recommends:</h3>
                  <button 
                    onClick={() => setAIRecommendations([])}
                    className="text-xs font-bold text-[#8B1E2D] hover:underline"
                  >
                    CHANGE VIBE
                  </button>
                </div>

                <div className="space-y-4">
                  {aiRecommendations.map((rec) => {
                    const item = mockMenu.find(i => i.id === rec.id);
                    if (!item) return null;
                    return (
                      <motion.div 
                        key={rec.id}
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="bg-gray-50 rounded-2xl p-4 border border-gray-100 flex gap-4 items-start"
                      >
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-20 h-20 rounded-xl object-cover shrink-0"
                        />
                        <div className="flex-1">
                          <h4 className="font-bold text-[#1a1a1a] flex items-center justify-between">
                            {item.name}
                            <span className="text-[#8B1E2D]">₹{item.price}</span>
                          </h4>
                          <p className="text-xs text-gray-500 italic mt-1 font-mono leading-relaxed">
                            "{rec.reason}"
                          </p>
                          <button 
                            onClick={() => handleAddToCart(item.id)}
                            className="mt-3 w-full bg-[#1a1a1a] text-white py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-[#2a2a2a] transition"
                          >
                            Add to Cart
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
                
                <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
                  <p className="text-[10px] text-amber-800 leading-tight">
                    <span className="font-black">GEN Z TIP:</span> These items are lowkey the main characters of our menu. Main character energy only. 💅
                  </p>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

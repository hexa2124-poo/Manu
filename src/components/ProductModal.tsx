import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, MessageSquare, Star } from 'lucide-react';
import { useStore } from '../store';
import { cn } from '../lib/utils';
import { MenuItem } from '../types';

export function ProductModal({ item, isOpen, onClose }: { item: MenuItem, isOpen: boolean, onClose: () => void }) {
  const { addToCart, restaurant } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(() => {
    const defaultVariants: Record<string, string> = {};
    item.variants?.forEach(v => {
      if (v.options.length > 0) defaultVariants[v.id] = v.options[0].id;
    });
    return defaultVariants;
  });

  const [selectedAddons, setSelectedAddons] = useState<Record<string, string[]>>({});

  if (!isOpen) return null;

  let totalVariantPrice = 0;
  Object.values(selectedVariants).forEach((optId) => {
    for (const variant of item.variants || []) {
      const opt = variant.options.find(o => o.id === optId);
      if (opt) {
        totalVariantPrice += opt.priceAdjustment;
        break;
      }
    }
  });

  let totalAddonPrice = 0;
  const allSelectedAddons: string[] = Object.values(selectedAddons).flat() as string[];
  allSelectedAddons.forEach((addonId) => {
    for (const group of item.addons || []) {
      const opt = group.options.find(o => o.id === addonId);
      if (opt) {
        totalAddonPrice += opt.price;
        break;
      }
    }
  });

  const toggleAddon = (groupId: string, addonId: string, maxSelections: number) => {
    setSelectedAddons(prev => {
      const groupAddons = prev[groupId] || [];
      if (groupAddons.includes(addonId)) {
        return { ...prev, [groupId]: groupAddons.filter(id => id !== addonId) };
      }
      
      if (maxSelections && groupAddons.length >= maxSelections) {
        return prev;
      }
      
      return { ...prev, [groupId]: [...groupAddons, addonId] };
    });
  };

  const handleAddToCart = () => {
    const finalPrice = item.price + totalVariantPrice + totalAddonPrice;
    
    addToCart({ 
      ...item, 
      price: finalPrice, 
      cartId: Date.now().toString(), 
      quantity,
      selectedVariants,
      selectedAddons: allSelectedAddons,
      notes
    });
    onClose();
  };

  const getCurrentPrice = () => {
    return ((item.price + totalVariantPrice + totalAddonPrice) * quantity).toFixed(2);
  };

  const isValid = () => {
    if (item.variants) {
      for (const variant of item.variants) {
        if (variant.required && !selectedVariants[variant.id]) return false;
      }
    }
    if (item.addons) {
      for (const group of item.addons) {
        const selectedCount = (selectedAddons[group.id] || []).length;
        if (group.minSelections && selectedCount < group.minSelections) return false;
      }
    }
    return true;
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-md"
        />
        <motion.div 
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 28, stiffness: 200 }}
          className="bg-[#F8F5EE] w-full max-w-md sm:rounded-[3rem] rounded-t-[3rem] overflow-hidden relative z-10 max-h-[90vh] flex flex-col shadow-2xl border border-white/20"
        >
          <div className="relative h-[300px] shrink-0 bg-gray-100">
            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#F8F5EE] via-black/10 to-transparent"></div>
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 bg-white/40 backdrop-blur-md text-[#1a1a1a] rounded-full flex items-center justify-center hover:bg-white transition shadow-sm border border-white/40 z-20"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="p-6 overflow-y-auto hide-scrollbar flex-1 -mt-20 relative z-10">
            <div className="bg-white p-6 rounded-3xl shadow-lg shadow-black/5 border border-[#1a1a1a]/5 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <div className={cn(
                  "w-4 h-4 border rounded-sm flex items-center justify-center",
                  item.dietType === 'veg' ? "border-green-600" : item.dietType === 'non-veg' ? "border-red-600" : "border-yellow-600"
                )}>
                  <div className={cn(
                    "w-2 h-2 rounded-full",
                    item.dietType === 'veg' ? "bg-green-600" : item.dietType === 'non-veg' ? "bg-red-600" : "bg-yellow-600"
                  )} />
                </div>
                {item.isBestseller && (
                  <span className="bg-[#C89B3C]/10 text-[#C89B3C] text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md flex items-center gap-1 shrink-0">
                    <Star className="w-3 h-3 fill-current" /> Bestseller
                  </span>
                )}
              </div>
              <h2 className="text-3xl font-display italic font-bold text-[#8B1E2D] mb-2">{item.name}</h2>
              <p className="text-[#1a1a1a]/60 text-sm leading-relaxed mb-4">{item.description}</p>
              
              <div className="flex items-center justify-between pt-4 border-t border-[#1a1a1a]/5">
                <span className="text-sm font-bold text-[#1a1a1a]/60">Base Price</span>
                <span className="text-sm font-bold text-[#1a1a1a]">{restaurant?.currencySymbol}{item.price.toFixed(2)}</span>
              </div>
              {(totalVariantPrice > 0 || totalAddonPrice > 0) && (
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-dashed border-[#1a1a1a]/10">
                  <span className="text-xs font-bold text-[#C89B3C] uppercase tracking-widest">Options Added</span>
                  <span className="text-sm font-bold text-[#C89B3C]">+{restaurant?.currencySymbol}{(totalVariantPrice + totalAddonPrice).toFixed(2)}</span>
                </div>
              )}
            </div>
            
            {/* Variants */}
            {item.variants && item.variants.length > 0 && (
              <div className="bg-white p-6 rounded-3xl shadow-md shadow-black/5 border border-[#1a1a1a]/5 mb-6 space-y-6">
                {item.variants.map(variant => (
                  <div key={variant.id}>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-[#C89B3C]">{variant.name}</h3>
                      {variant.required && <span className="text-[10px] text-[#1a1a1a]/50 bg-[#F8F5EE] px-2 py-1 rounded font-bold">REQUIRED</span>}
                    </div>
                    <div className="space-y-2">
                      {variant.options.map((opt) => (
                        <label key={opt.id} className={cn(
                          "flex items-center justify-between py-3 px-4 border rounded-2xl cursor-pointer transition-all",
                          selectedVariants[variant.id] === opt.id ? "border-[#8B1E2D] bg-[#8B1E2D]/5" : "border-[#1a1a1a]/10 hover:border-[#8B1E2D]/50"
                        )}>
                          <div className="flex items-center gap-3">
                            <input 
                              type="radio" 
                              name={variant.id} 
                              className="w-5 h-5 accent-[#8B1E2D]" 
                              checked={selectedVariants[variant.id] === opt.id}
                              onChange={() => setSelectedVariants(prev => ({ ...prev, [variant.id]: opt.id }))}
                            />
                            <span className={cn("font-medium", selectedVariants[variant.id] === opt.id ? "text-[#8B1E2D]" : "text-[#1a1a1a]")}>{opt.name}</span>
                          </div>
                          {opt.priceAdjustment > 0 && <span className="text-xs font-bold opacity-60">+{restaurant?.currencySymbol}{opt.priceAdjustment}</span>}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Addons */}
            {item.addons && item.addons.length > 0 && (
              <div className="bg-white p-6 rounded-3xl shadow-md shadow-black/5 border border-[#1a1a1a]/5 mb-6 space-y-6">
                {item.addons.map(addonGroup => (
                  <div key={addonGroup.id}>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-widest text-[#C89B3C]">{addonGroup.name}</h3>
                        <p className="text-[10px] text-[#1a1a1a]/50 mt-1 uppercase">
                          {addonGroup.minSelections > 0 ? `Choose at least ${addonGroup.minSelections}` : 'Choose options'}
                          {addonGroup.maxSelections > 0 ? ` (up to ${addonGroup.maxSelections})` : ''}
                        </p>
                      </div>
                      <span className="text-[10px] text-[#1a1a1a]/50 bg-[#F8F5EE] px-2 py-1 rounded font-bold">
                        {addonGroup.minSelections > 0 ? 'REQUIRED' : 'OPTIONAL'}
                      </span>
                    </div>
                    <div className="space-y-2">
                      {addonGroup.options.map((opt) => {
                        const isSelected = (selectedAddons[addonGroup.id] || []).includes(opt.id);
                        return (
                          <label key={opt.id} className={cn(
                            "flex items-center justify-between py-3 px-4 border rounded-2xl cursor-pointer transition-all",
                            isSelected ? "border-[#8B1E2D] bg-[#8B1E2D]/5" : "border-[#1a1a1a]/10 hover:border-[#8B1E2D]/50"
                          )}>
                            <div className="flex items-center gap-3">
                              <input 
                                type="checkbox" 
                                className="w-5 h-5 accent-[#8B1E2D] rounded flex-shrink-0" 
                                checked={isSelected}
                                onChange={() => toggleAddon(addonGroup.id, opt.id, addonGroup.maxSelections)}
                              />
                              <span className={cn("font-medium", isSelected ? "text-[#8B1E2D]" : "text-[#1a1a1a]")}>{opt.name}</span>
                            </div>
                            <span className="text-xs font-bold opacity-60 flex-shrink-0">+{restaurant?.currencySymbol}{opt.price}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Notes */}
            <div className="bg-white p-6 rounded-3xl shadow-md shadow-black/5 border border-[#1a1a1a]/5 mb-4">
              <div className="flex items-center gap-2 mb-4">
                <MessageSquare className="w-4 h-4 text-[#C89B3C]" />
                <h3 className="text-xs font-bold uppercase tracking-widest text-[#C89B3C]">Special Instructions</h3>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {['No Onions', 'Extra Spicy', 'Less Salt', 'No Garlic', 'Gluten Free', 'Vegan Style'].map(preset => (
                  <button
                    key={preset}
                    onClick={() => {
                      if (notes.includes(preset)) {
                        setNotes(notes.replace(preset, '').replace(/,\s*,/, ',').trim().replace(/^,/, ''));
                      } else {
                        setNotes(prev => prev ? `${prev}, ${preset}` : preset);
                      }
                    }}
                    className={cn(
                      "text-[10px] font-bold px-3 py-1.5 rounded-full border transition-all",
                      notes.includes(preset) 
                        ? "bg-[#8B1E2D] text-white border-transparent" 
                        : "bg-[#F8F5EE] text-[#1a1a1a]/60 border-[#1a1a1a]/10 hover:border-[#8B1E2D]"
                    )}
                  >
                    {preset}
                  </button>
                ))}
              </div>

              <textarea 
                className="w-full bg-[#F8F5EE] border border-[#1a1a1a]/10 rounded-2xl p-4 text-sm focus:outline-none focus:border-[#8B1E2D] transition-colors resize-none font-mono text-[11px]"
                placeholder="Any other special requests for the kitchen?"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
              <p className="text-[9px] text-gray-400 mt-2 font-mono uppercase text-center tracking-tighter italic">
                * Our chefs will do their best to accommodate your requests fr fr
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 bg-white border-t border-[#1a1a1a]/5 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] pb-safe shrink-0 relative z-20">
            <div className="flex items-center gap-4">
              {/* Quantity */}
              <div className="flex items-center bg-[#F8F5EE] rounded-full border border-[#1a1a1a]/5 h-14 shadow-inner">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-14 h-14 flex items-center justify-center text-[#1a1a1a]/60 active:bg-[#1a1a1a]/5 rounded-l-full transition"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <div className="w-8 text-center font-bold text-lg text-[#1a1a1a]">{quantity}</div>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-14 h-14 flex items-center justify-center text-[#8B1E2D] active:bg-[#8B1E2D]/10 rounded-r-full transition"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              
              {/* Add Button */}
              <button 
                onClick={handleAddToCart}
                disabled={!isValid()}
                className="flex-1 bg-[#8B1E2D] text-white rounded-full h-14 flex items-center justify-between px-6 font-bold uppercase tracking-widest text-xs shadow-xl border border-white/20 active:scale-95 transition-transform disabled:opacity-50 disabled:active:scale-100 disabled:cursor-not-allowed"
              >
                <span>Add Item</span>
                <span className="text-sm font-sans">{restaurant?.currencySymbol}{getCurrentPrice()}</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

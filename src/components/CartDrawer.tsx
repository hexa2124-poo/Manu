import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, ShoppingBag, Receipt, ArrowRight, CheckCircle } from 'lucide-react';
import { useStore } from '../store';
import { cn } from '../lib/utils';
import { Order } from '../types';

export function CartDrawer() {
  const { isCartOpen, setCartOpen, cart, updateQuantity, removeFromCart, restaurant, discount, promoCode, setPromoCode, setDiscount, addOrder, clearCart } = useStore();
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [inputPromoCode, setInputPromoCode] = useState('');
  const [promoMessage, setPromoMessage] = useState({ type: '', text: '' });

  const handleApplyPromo = () => {
    if (!inputPromoCode.trim()) return;
    
    const code = inputPromoCode.trim().toUpperCase();
    
    // Parse code (e.g. SNAKE10-XXXX or WELCOME20)
    const match = code.match(/^SNAKE(\d+)/);
    
    if (match) {
      const amount = parseInt(match[1], 10);
      if ([5, 10, 15, 25].includes(amount)) {
        setDiscount(amount);
        setPromoCode(code);
        setPromoMessage({ type: 'success', text: 'Promo code applied!' });
        setInputPromoCode('');
        setTimeout(() => setPromoMessage({ type: '', text: '' }), 3000);
        return;
      }
    }
    
    if (code === 'WELCOME10') {
      setDiscount(10);
      setPromoCode(code);
      setPromoMessage({ type: 'success', text: 'Welcome discount applied!' });
      setInputPromoCode('');
      setTimeout(() => setPromoMessage({ type: '', text: '' }), 3000);
      return;
    }

    setPromoMessage({ type: 'error', text: 'Invalid promo code' });
    setTimeout(() => setPromoMessage({ type: '', text: '' }), 3000);
  };

  if (!restaurant) return null;

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const discountAmount = subtotal * (discount / 100);
  const discountedSubtotal = subtotal - discountAmount;
  const tax = discountedSubtotal * (restaurant.taxRate / 100);
  const total = discountedSubtotal + tax;

  const removeDiscount = () => {
    setDiscount(0);
    setPromoCode(null);
  };

  const handlePlaceOrder = () => {
    setIsPlacingOrder(true);
    setTimeout(() => {
      const newOrder: Order = {
        id: `ORD-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
        items: [...cart],
        subtotal,
        discountAmount,
        tax,
        total,
        date: new Date().toISOString(),
        status: 'pending',
        promoCode
      };
      addOrder(newOrder);
      setOrderPlaced(true);
      setIsPlacingOrder(false);
      clearCart();
      removeDiscount();
      
      setTimeout(() => {
        setOrderPlaced(false);
        setCartOpen(false);
      }, 2000);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="w-full max-w-md bg-white h-full relative z-10 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-4 border-b border-[#1a1a1a]/5 flex items-center justify-between bg-white shrink-0">
              <h2 className="text-2xl font-display italic font-bold text-[#8B1E2D] flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#C89B3C]" />
                Your Order
              </h2>
              <button 
                onClick={() => setCartOpen(false)}
                className="w-10 h-10 bg-[#F8F5EE] text-[#1a1a1a] rounded-full flex items-center justify-center hover:bg-gray-200 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 bg-[#FDFCF8]">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-400">
                  <ShoppingBag className="w-16 h-16 mb-4 opacity-20" />
                  <p className="font-medium">Your cart is empty</p>
                  <p className="text-sm">Add some delicious items from the menu!</p>
                  <button 
                    onClick={() => setCartOpen(false)}
                    className="mt-6 px-6 py-2 bg-[#8B1E2D]/10 text-[#8B1E2D] rounded-full font-semibold"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.cartId} className="bg-white p-4 rounded-3xl border border-[#1a1a1a]/5 shadow-sm flex gap-4">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 bg-[#F8F5EE] border border-[#1a1a1a]/5">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between">
                            <h3 className="font-display italic font-semibold text-[#8B1E2D] leading-tight text-lg">{item.name}</h3>
                            <button onClick={() => removeFromCart(item.cartId)} className="text-[#1a1a1a]/40 hover:text-red-500">
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          
                          {(item.selectedVariants && Object.keys(item.selectedVariants).length > 0) || (item.selectedAddons && item.selectedAddons.length > 0) ? (
                            <p className="text-[10px] text-[#1a1a1a]/60 leading-tight mt-1">
                              {[
                                ...Object.values(item.selectedVariants || {}).map(vId => {
                                  for (const variant of item.variants || []) {
                                    const opt = variant.options.find(o => o.id === vId);
                                    if (opt) return opt.name;
                                  }
                                  return '';
                                }),
                                ...(item.selectedAddons || []).map(aId => {
                                  for (const group of item.addons || []) {
                                    const opt = group.options.find(o => o.id === aId);
                                    if (opt) return opt.name;
                                  }
                                  return '';
                                })
                              ].filter(Boolean).join(', ')}
                            </p>
                          ) : null}

                          {item.notes && (
                            <p className="text-[10px] text-[#1a1a1a]/50 italic mt-1 bg-[#F8F5EE] p-1.5 rounded pr-2">
                              "<span className="truncate">{item.notes}</span>"
                            </p>
                          )}

                          <div className="text-xs font-bold text-[#C89B3C] mt-2">{restaurant.currencySymbol}{item.price.toFixed(2)}</div>
                        </div>
                        
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center bg-gray-50 rounded-xl border border-gray-200 h-9">
                            <button 
                              onClick={() => item.quantity > 1 ? updateQuantity(item.cartId, item.quantity - 1) : removeFromCart(item.cartId)}
                              className="w-9 h-full flex items-center justify-center text-gray-500 active:bg-gray-200 rounded-l-xl transition"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <div className="w-6 text-center font-medium text-sm">{item.quantity}</div>
                            <button 
                              onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                              className="w-9 h-full flex items-center justify-center text-[#8B1E2D] active:bg-red-50 rounded-r-xl transition"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          <span className="font-bold text-[#1a1a1a]">{restaurant.currencySymbol}{(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Promo Code Section */}
                  <div className="mt-8 bg-white rounded-3xl p-6 border border-[#1a1a1a]/5 shadow-sm">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-[#C89B3C] mb-4 flex items-center gap-2">
                       Apply Promo Code
                    </h3>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={inputPromoCode}
                        onChange={(e) => setInputPromoCode(e.target.value)}
                        placeholder="Enter code (e.g., SNAKE10)" 
                        className="flex-1 bg-[#F8F5EE] border border-[#1a1a1a]/10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-[#8B1E2D]"
                      />
                      <button 
                        onClick={handleApplyPromo}
                        className="bg-[#1a1a1a] text-white px-4 py-2 rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-[#1a1a1a]/80 transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                    {promoMessage.text && (
                      <p className={`text-xs mt-2 ${promoMessage.type === 'success' ? 'text-green-600' : 'text-red-500'}`}>
                        {promoMessage.text}
                      </p>
                    )}
                  </div>

                  {/* Bill Details */}
                  <div className="mt-8 bg-white rounded-3xl p-6 border border-[#1a1a1a]/5 shadow-sm">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-[#C89B3C] mb-4 flex items-center gap-2">
                      <Receipt className="w-4 h-4" /> Bill Details
                    </h3>
                    <div className="space-y-3 text-sm text-[#1a1a1a]/70">
                      <div className="flex justify-between">
                        <span>Item Total</span>
                        <span className="font-medium text-[#1a1a1a]">{restaurant.currencySymbol}{subtotal.toFixed(2)}</span>
                      </div>
                      
                      {discount > 0 && (
                        <div className="flex justify-between items-center text-green-600">
                          <div className="flex items-center gap-2">
                            <span>Discount ({discount}%)</span>
                            <span className="bg-green-100 text-green-700 text-[9px] font-mono px-1.5 py-0.5 rounded uppercase font-bold">{promoCode}</span>
                            <button onClick={removeDiscount} className="text-gray-400 hover:text-red-500 ml-1">
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="font-medium">-{restaurant.currencySymbol}{discountAmount.toFixed(2)}</span>
                        </div>
                      )}

                      <div className="flex justify-between">
                        <span>Taxes & Charges ({restaurant.taxRate}%)</span>
                        <span className="font-medium text-[#1a1a1a]">{restaurant.currencySymbol}{tax.toFixed(2)}</span>
                      </div>
                      <div className="pt-4 border-t border-[#F8F5EE] flex justify-between font-display italic font-bold text-xl text-[#8B1E2D]">
                        <span>Grand Total</span>
                        <span>{restaurant.currencySymbol}{total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer / Checkout */}
            {cart.length > 0 && !orderPlaced && (
              <div className="p-4 bg-white border-t border-[#1a1a1a]/5 pb-safe shrink-0">
                <button 
                  onClick={handlePlaceOrder}
                  disabled={isPlacingOrder}
                  className="w-full bg-[#8B1E2D] text-white rounded-full h-14 flex items-center justify-between px-6 shadow-xl border border-white/20 active:scale-95 transition-transform group disabled:opacity-70 disabled:active:scale-100"
                >
                  <div className="flex flex-col items-start leading-tight">
                    <span className="text-xs text-white/80 font-normal uppercase tracking-wider">Total to pay</span>
                    <span className="text-lg">{restaurant.currencySymbol}{total.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center gap-2 font-bold uppercase tracking-widest text-[10px]">
                    {isPlacingOrder ? 'PROCESSING...' : 'PLACE ORDER'}
                    {!isPlacingOrder && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                  </div>
                </button>
              </div>
            )}
            
            {orderPlaced && (
               <div className="flex-1 flex flex-col items-center justify-center p-8 bg-white absolute inset-0 z-20">
                 <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center">
                   <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                     <CheckCircle className="w-10 h-10" />
                   </div>
                   <h2 className="text-2xl font-display font-bold text-[#1a1a1a] mb-2">Order placed!</h2>
                   <p className="text-gray-500 text-center mb-8">Your order has been received and is being prepared.</p>
                 </motion.div>
               </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

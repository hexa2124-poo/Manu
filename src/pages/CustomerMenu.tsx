import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingBag, Star, ChevronRight, X, Minus, Plus, BellRing, Gamepad2, Sparkles } from 'lucide-react';
import { useStore } from '../store';
import { mockRestaurant, mockMenu, mockCategories } from '../data/mockData';
import { cn } from '../lib/utils';
import { CartDrawer } from '../components/CartDrawer';
import { ProductModal } from '../components/ProductModal';
import { SplashScreen } from '../components/SplashScreen';
import { MobileBottomNav } from '../components/MobileBottomNav';
import { PWAInstallPopup } from '../components/PWAInstallPopup';
import { BackToTop } from '../components/BackToTop';
import { GameCenterModal } from '../components/GameCenterModal';
import { AIRecommendationModal } from '../components/AIRecommendationModal';
import { SquadOrderTicker } from '../components/SquadOrderTicker';
import { OrderHistoryModal } from '../components/OrderHistoryModal';
import { ActiveOrderBanner } from '../components/ActiveOrderBanner';
import { MenuItem } from '../types';

export default function CustomerMenu() {
  const { restaurantSlug } = useParams();
  const { 
    restaurant, setRestaurant, 
    cart, setCartOpen, 
    activeCategory, setActiveCategory,
    searchQuery, setSearchQuery,
    vegOnly, setVegOnly,
    setGameCenterOpen,
    setAIRecommendationOpen,
    tableNumber, setTableNumber
  } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [showSplash, setShowSplash] = useState(true);
  const [waiterCalled, setWaiterCalled] = useState(false);
  const [isEditingTable, setIsEditingTable] = useState(false);
  const [tempTable, setTempTable] = useState('');

  // Initialize data
  useEffect(() => {
    // In real app, fetch by slug. Here we use mock data.
    setRestaurant(mockRestaurant);
  }, [setRestaurant]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 150);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!restaurant) return <div className="min-h-screen flex items-center justify-center bg-[#F8F5EE]">Loading...</div>;

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Filter menu items
  const filteredMenu = mockMenu.filter(item => {
    if (vegOnly && item.dietType !== 'veg' && item.dietType !== 'vegan') return false;
    if (searchQuery && !item.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (activeCategory !== 'all' && item.categoryId !== activeCategory) return false;
    return true;
  });

  return (
    <>
      {showSplash ? (
        <SplashScreen restaurant={restaurant} onComplete={() => setShowSplash(false)} />
      ) : (
        <div className="min-h-screen bg-[#F8F5EE] text-[#1a1a1a] pb-32 font-sans overflow-x-hidden">
          {/* Dynamic Header */}
      <motion.header 
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
          scrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-4"
        )}
      >
        <div className="container max-w-2xl mx-auto px-4 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className={cn(
              "rounded-full overflow-hidden border-2 border-white shadow-sm transition-all duration-300",
              scrolled ? "w-10 h-10" : "w-14 h-14"
            )}>
              <img src={restaurant.logo} alt={restaurant.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <h1 className={cn(
                "font-display italic font-bold text-[#8B1E2D] transition-all duration-300",
                scrolled ? "text-xl" : "text-3xl"
              )}>{restaurant.name}</h1>
              {!scrolled && (
                <button 
                  onClick={() => {
                    setTempTable(tableNumber || '');
                    setIsEditingTable(true);
                  }}
                  className="text-[10px] text-[#C89B3C] uppercase tracking-widest font-bold mt-1 hover:underline flex items-center gap-1"
                >
                  {tableNumber ? `Table ${tableNumber}` : 'Set Table'}
                </button>
              )}
            </div>
          </motion.div>

          <div className="flex items-center gap-3">
            <button 
              className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-700 hover:text-[#8B1E2D] transition border border-gray-100"
              onClick={() => {}}
            >
              <Search className="w-5 h-5" />
            </button>
            <button 
              className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-[#8B1E2D] relative border border-gray-100"
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C89B3C] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                  {totalCartItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Hero Cover */}
      <div className="relative h-[280px] w-full bg-gray-200">
        <img 
          src={restaurant.coverImage} 
          alt="Cover" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FDFCF8] via-[#FDFCF8]/20 to-transparent" />
      </div>

      <main className="container max-w-2xl mx-auto px-4 -mt-10 relative z-10">
        <SquadOrderTicker />
        
        {!tableNumber && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 bg-white rounded-2xl p-4 shadow-sm border border-[#C89B3C]/20 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#C89B3C]/10 rounded-xl flex items-center justify-center">
                <span className="text-xl">🪑</span>
              </div>
              <div>
                <h4 className="text-[#1a1a1a] font-bold text-sm">Where are you sitting?</h4>
                <p className="text-gray-500 text-[10px] uppercase font-bold tracking-tight">Enter table number for faster service</p>
              </div>
            </div>
            <button 
              onClick={() => {
                setTempTable('');
                setIsEditingTable(true);
              }}
              className="bg-[#C89B3C] text-white px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-[#b08833] transition"
            >
              Set Table
            </button>
          </motion.div>
        )}

        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-4 bg-gradient-to-r from-[#8B1E2D] to-[#5a131d] rounded-2xl p-4 flex items-center justify-between cursor-pointer group shadow-lg border border-white/10"
          onClick={() => setAIRecommendationOpen(true)}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h4 className="text-white font-display italic font-bold text-sm tracking-tight">VIBE CHECK</h4>
              <p className="text-white/60 text-[9px] font-mono uppercase">AI Recommended Menu</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
        </motion.div>
        {/* Play & Win Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 bg-gradient-to-r from-[#1A2A1A] to-[#43523d] rounded-3xl p-4 shadow-lg border border-[#87A96B]/30 flex flex-col sm:flex-row items-center justify-between gap-4 cursor-pointer overflow-hidden relative"
          onClick={() => setGameCenterOpen(true)}
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#87A96B]/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
          <div className="flex items-center gap-4 z-10">
            <div className="w-12 h-12 bg-[#87A96B]/20 rounded-full flex items-center justify-center shrink-0 border border-[#87A96B]/30">
              <Gamepad2 className="w-6 h-6 text-[#87A96B]" />
            </div>
            <div>
              <h3 className="font-display italic font-bold text-white text-lg leading-tight uppercase">Game Center</h3>
              <p className="text-[#87A96B] text-xs font-bold font-mono tracking-widest mt-1">PLAY & WIN DISCOUNTS</p>
            </div>
          </div>
          <button className="whitespace-nowrap bg-[#87A96B] text-[#1A2A1A] px-5 py-2.5 rounded-full font-bold uppercase tracking-widest text-xs z-10 hover:bg-[#9BC085] transition-colors shadow-lg">
            Play Now
          </button>
        </motion.div>

        {/* Search & Filter Bar */}

        <div className="bg-white rounded-3xl p-2 shadow-sm border border-[#1a1a1a]/5 mb-8 flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2 px-3">
            <Search className="w-5 h-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search for dishes..." 
              className="w-full bg-transparent border-none focus:outline-none text-sm font-sans"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button 
              className="p-1.5 hover:bg-gray-100 rounded-full transition group"
              onClick={() => {
                alert("Voice search activated... (Simulation)");
                // In a real app, use Web Speech API here
              }}
            >
              <div className="relative">
                <BellRing className="w-4 h-4 text-[#8B1E2D]/40 group-hover:text-[#8B1E2D]" />
                <div className="absolute inset-0 bg-[#8B1E2D]/20 rounded-full scale-150 animate-ping opacity-0 group-hover:opacity-100" />
              </div>
            </button>
          </div>
          <div className="w-[1px] h-8 bg-gray-100" />
          <button 
            onClick={() => setVegOnly(!vegOnly)}
            className={cn(
              "flex items-center gap-1.5 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition",
              vegOnly ? "bg-[#8B1E2D]/10 text-[#8B1E2D]" : "bg-gray-50 text-[#1a1a1a]/60 hover:bg-gray-100"
            )}
          >
            <div className={cn("w-3 h-3 border rounded-sm flex items-center justify-center", vegOnly ? "border-green-600" : "border-gray-400")}>
               <div className={cn("w-1.5 h-1.5 rounded-full", vegOnly ? "bg-green-600" : "bg-gray-400")} />
            </div>
            Veg
          </button>
        </div>

        {/* Categories Bar */}
        <div className="sticky top-[72px] z-30 bg-[#F8F5EE]/95 backdrop-blur py-3 mb-6 -mx-4 px-4 overflow-x-auto hide-scrollbar">
          <div className="flex gap-4 min-w-max">
            <button
              onClick={() => setActiveCategory('all')}
              className={cn(
                "pb-1 text-[10px] font-bold uppercase tracking-widest transition-all duration-300",
                activeCategory === 'all' 
                  ? "text-[#8B1E2D] border-b-2 border-[#8B1E2D]" 
                  : "opacity-40 hover:opacity-100 border-b-2 border-transparent"
              )}
            >
              All
            </button>
            {mockCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "pb-1 text-[10px] font-bold uppercase tracking-widest transition-all duration-300",
                  activeCategory === cat.id 
                    ? "text-[#8B1E2D] border-b-2 border-[#8B1E2D]" 
                    : "opacity-40 hover:opacity-100 border-b-2 border-transparent"
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-4">
          <AnimatePresence>
            {filteredMenu.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="bg-white rounded-[2rem] p-4 flex gap-4 cursor-pointer border border-[#1a1a1a]/5 shadow-[0_2px_15px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(139,30,45,0.08)] hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden"
                onClick={() => setSelectedItem(item)}
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#8B1E2D]/5 to-transparent rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700" />
                {/* Info */}
                <div className="flex-1 py-1">
                  <div className="flex items-start justify-between mb-1">
                    <div className={cn(
                      "w-4 h-4 border rounded-sm flex items-center justify-center shrink-0 mt-1",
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
                  
                  <h3 className="font-display italic font-semibold text-[#8B1E2D] text-lg leading-tight mb-1">{item.name}</h3>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-xs font-bold text-[#C89B3C]">{restaurant.currencySymbol}{item.price.toFixed(2)}</span>
                    {item.originalPrice && (
                      <span className="text-xs text-[#1a1a1a]/40 line-through">{restaurant.currencySymbol}{item.originalPrice.toFixed(2)}</span>
                    )}
                  </div>
                  <p className="text-[10px] opacity-60 line-clamp-2 leading-tight">{item.description}</p>
                </div>
                
                {/* Image & Add Button */}
                <div className="relative w-[120px] shrink-0 flex flex-col items-center">
                  <div className="w-[120px] h-[120px] rounded-[1.5rem] overflow-hidden shadow-sm bg-gray-100 ring-4 ring-[#F8F5EE] group-hover:ring-white transition-all duration-300">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out" 
                    />
                  </div>
                  <div className="absolute -bottom-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <button 
                      className="bg-[#8B1E2D] text-white shadow-[0_4px_12px_rgba(139,30,45,0.3)] w-10 h-10 rounded-full text-2xl font-light flex items-center justify-center hover:bg-[#6c1723] active:scale-90 hover:scale-110 transition-all"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedItem(item);
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </main>

      {/* Floating Actions Container (Desktop only) */}
      <div className="fixed bottom-6 left-0 right-0 z-40 px-4 justify-center hidden md:flex gap-4 pointer-events-none">
        <div className="max-w-2xl w-full flex justify-between items-end">
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-14 h-14 bg-white text-[#8B1E2D] rounded-full flex items-center justify-center shadow-xl border border-[#1a1a1a]/10 hover:bg-[#F8F5EE] active:scale-95 transition-all pointer-events-auto group relative"
            onClick={() => {
              setWaiterCalled(true);
              setTimeout(() => setWaiterCalled(false), 3000);
            }}
          >
            <BellRing className={cn("w-6 h-6", waiterCalled ? "text-[#C89B3C]" : "")} />
            <span className="absolute -top-10 bg-[#1a1a1a] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Call Waiter</span>
          </motion.button>

          {/* Floating View Cart Button (Desktop only) */}
          {totalCartItems > 0 && (
            <motion.div 
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              className="max-w-md w-full ml-auto pointer-events-auto"
            >
              <button 
                onClick={() => setCartOpen(true)}
                className="w-full bg-[#8B1E2D] text-white rounded-full p-4 flex items-center justify-between shadow-xl border border-white/20 hover:bg-[#6c1723] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold">
                    {totalCartItems}
                  </div>
                  <span className="font-display font-medium">View Cart</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold">
                    {restaurant.currencySymbol}
                    {cart.reduce((acc, item) => acc + (item.price * item.quantity), 0).toFixed(2)}
                  </span>
                  <ChevronRight className="w-5 h-5" />
                </div>
              </button>
            </motion.div>
          )}
        </div>
      </div>

      {/* Waiter Toast Notification */}
      <AnimatePresence>
        {waiterCalled && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-24 hidden md:flex left-1/2 -translate-x-1/2 bg-[#1a1a1a] text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest shadow-xl z-50 whitespace-nowrap items-center gap-2 border border-white/10"
          >
            <BellRing className="w-4 h-4 text-[#C89B3C]" />
            Waiter notified
          </motion.div>
        )}
      </AnimatePresence>

      {/* Product Modal overlay could be built as a separate component */}
      {selectedItem && (
        <ProductModal 
          item={selectedItem} 
          isOpen={!!selectedItem} 
          onClose={() => setSelectedItem(null)} 
        />
      )}
      <ActiveOrderBanner />
      <CartDrawer />
      <OrderHistoryModal />
      <GameCenterModal />
      <AIRecommendationModal />
      <MobileBottomNav />
      <PWAInstallPopup />
      <BackToTop />

      {/* Table Number Modal */}
      <AnimatePresence>
        {isEditingTable && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditingTable(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 w-full max-w-xs relative z-10 shadow-2xl"
            >
              <h3 className="text-lg font-bold mb-4 text-[#1a1a1a]">Enter Table Number</h3>
              <input 
                type="text" 
                autoFocus
                placeholder="e.g. 12"
                value={tempTable}
                onChange={(e) => setTempTable(e.target.value)}
                className="w-full bg-gray-100 border-none rounded-xl p-4 text-center font-bold text-xl mb-4 focus:ring-2 focus:ring-[#8B1E2D] outline-none"
              />
              <div className="flex gap-3">
                <button 
                  onClick={() => setIsEditingTable(false)}
                  className="flex-1 py-3 text-gray-500 font-bold uppercase text-xs tracking-widest"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    setTableNumber(tempTable || null);
                    setIsEditingTable(false);
                  }}
                  className="flex-1 py-3 bg-[#8B1E2D] text-white rounded-xl font-bold uppercase text-xs tracking-widest shadow-lg"
                >
                  Save
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
    )}
    </>
  );
}


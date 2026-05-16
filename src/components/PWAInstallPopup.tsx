import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, X } from 'lucide-react';

export function PWAInstallPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    // Check if dismissed previously
    if (localStorage.getItem('pwaPromptDismissed') === 'true') {
      return;
    }

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsVisible(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setIsVisible(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem('pwaPromptDismissed', 'true');
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed bottom-24 left-4 right-4 z-40 md:hidden"
        >
          <div className="bg-[#1a1a1a] text-white p-4 rounded-3xl shadow-2xl flex items-center gap-4 relative overflow-hidden border border-white/10">
            <div className="absolute top-0 right-0 p-2">
              <button 
                onClick={handleDismiss}
                className="text-white/50 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
              <Download className="w-6 h-6 text-[#C89B3C]" />
            </div>
            
            <div className="flex-1 pr-4">
              <h4 className="font-bold text-sm">Install Menu App</h4>
              <p className="text-[10px] text-white/60">For faster ordering & offers</p>
            </div>
            
            <button 
              onClick={handleInstall}
              className="bg-[#8B1E2D] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest"
            >
              Install
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

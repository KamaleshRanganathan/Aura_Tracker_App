import { motion, AnimatePresence } from 'motion/react';
import { Smartphone, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function InstallBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      
      const isInstalled = window.localStorage.getItem('aura_installed') === 'true';
      if (!isInstalled) {
        setIsVisible(true);
      }
    };

    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      window.localStorage.setItem('aura_installed', 'true');
      setIsVisible(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          className="fixed bottom-20 left-4 right-4 bg-surface-2 border border-violet/30 rounded-2xl p-4 z-[100] shadow-2xl flex items-center gap-4 max-w-md mx-auto"
        >
          <div className="w-12 h-12 bg-violet/20 rounded-xl flex items-center justify-center text-violet">
            <Smartphone size={24} />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-bold">Install Aura</h4>
            <p className="text-xs text-text-2">Add to home screen for the full experience</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleInstall}
              className="bg-violet text-white text-xs font-bold px-4 py-2 rounded-lg"
            >
              Install
            </button>
            <button
              onClick={handleDismiss}
              className="text-text-3 p-2"
            >
              <X size={18} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

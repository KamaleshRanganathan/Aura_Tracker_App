import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface CelebrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  streak: number;
  xp: number;
}

export default function CelebrationModal({ isOpen, onClose, streak, xp }: CelebrationModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 300 }}
              className="bg-surface-2 border border-violet/30 rounded-[32px] p-8 w-full max-w-sm text-center relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet via-emerald to-violet" />
              
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-6xl mb-4"
              >
                🎉
              </motion.div>

              <motion.h2
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-3xl font-black mb-2"
              >
                All Done!
              </motion.h2>

              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-emerald font-bold mb-6"
              >
                Streak saved for today!
              </motion.p>

              <div className="flex justify-around items-center mb-8">
                <div className="text-center">
                  <div className="text-3xl mb-1">🔥</div>
                  <div className="text-xl font-black text-violet">{streak}</div>
                  <div className="text-[10px] uppercase font-bold text-text-3">Streak</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-1">⚡</div>
                  <div className="text-xl font-black text-amber">+{xp}</div>
                  <div className="text-[10px] uppercase font-bold text-text-3">Today's XP</div>
                </div>
              </div>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="w-full bg-violet text-white font-extrabold py-4 rounded-2xl shadow-lg"
              >
                Keep it up!
              </motion.button>

              <button 
                onClick={onClose}
                className="absolute top-4 right-4 text-text-3"
              >
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

import { motion, AnimatePresence } from 'motion/react';

interface XPToastProps {
  amount: number;
  isVisible: boolean;
  onComplete: () => void;
}

export default function XPToast({ amount, isVisible, onComplete }: XPToastProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 0, scale: 0.5 }}
          animate={{ opacity: 1, y: -100, scale: 1.2 }}
          exit={{ opacity: 0 }}
          onAnimationComplete={onComplete}
          className="fixed pointer-events-none z-[100] left-1/2 -translate-x-1/2 font-black text-2xl text-violet drop-shadow-[0_0_10px_rgba(124,58,237,0.5)]"
        >
          +{amount} XP ⚡
        </motion.div>
      )}
    </AnimatePresence>
  );
}

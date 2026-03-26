import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface StreakFlameProps {
  count: number;
  best: number;
  size?: 'sm' | 'lg';
}

export default function StreakFlame({ count, best, size = 'sm' }: StreakFlameProps) {
  const isLarge = size === 'lg';
  
  const getFlameStyle = () => {
    if (count >= 15) return "text-7xl pulse-0.7s rainbow-shimmer";
    if (count >= 8) return "text-6xl pulse-1s text-violet-amber";
    if (count >= 4) return "text-5xl pulse-1.5s text-orange-500";
    return "text-4xl pulse-2s text-amber";
  };

  return (
    <div className={cn("flex flex-col items-center", isLarge ? "gap-2" : "gap-0.5")}>
      <motion.div
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.8, 1, 0.8]
        }}
        transition={{ 
          duration: count >= 15 ? 0.7 : count >= 8 ? 1 : count >= 4 ? 1.5 : 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className={cn(
          "leading-none select-none",
          isLarge ? getFlameStyle() : "text-2xl"
        )}
      >
        🔥
      </motion.div>
      
      <div className="flex flex-col items-center">
        <span className={cn("font-extrabold text-violet leading-none", isLarge ? "text-4xl" : "text-sm")}>
          {count}
        </span>
        {isLarge && (
          <>
            <span className="text-text-3 text-xs uppercase font-bold tracking-widest mt-1">Day Streak</span>
            <span className="text-text-3 text-[10px] mt-2">Best: {best}</span>
          </>
        )}
      </div>
    </div>
  );
}

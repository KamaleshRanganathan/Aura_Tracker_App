import { useStorage } from './useStorage';
import { StreakData, checkStreakOnOpen } from '../utils/streakLogic';
import { useEffect } from 'react';

export function useStreak() {
  const [streak, setStreak] = useStorage<StreakData>('aura_streak', {
    currentStreak: 0,
    bestStreak: 0,
    lastActiveDate: '',
    freezesAvailable: 1,
    lastFreezeEarned: '',
    streakHistory: {}
  });

  useEffect(() => {
    const updated = checkStreakOnOpen(streak);
    if (updated.currentStreak !== streak.currentStreak || updated.lastActiveDate !== streak.lastActiveDate) {
      setStreak(updated);
    }
  }, []);

  const incrementStreak = () => {
    setStreak(prev => {
      const newStreak = prev.currentStreak + 1;
      return {
        ...prev,
        currentStreak: newStreak,
        bestStreak: Math.max(prev.bestStreak, newStreak)
      };
    });
  };

  const resetStreak = () => {
    setStreak(prev => ({ ...prev, currentStreak: 0 }));
  };

  return { streak, incrementStreak, resetStreak };
}

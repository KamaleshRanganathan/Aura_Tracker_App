import { format, subDays, parseISO, isSameDay } from 'date-fns';

export interface StreakData {
  currentStreak: number;
  bestStreak: number;
  lastActiveDate: string;
  freezesAvailable: number;
  lastFreezeEarned: string;
  streakHistory: Record<string, 'complete' | 'partial' | 'missed' | 'frozen'>;
}

export const checkStreakOnOpen = (currentStreakData: StreakData): StreakData => {
  const today = format(new Date(), 'yyyy-MM-dd');
  const yesterday = format(subDays(new Date(), 1), 'yyyy-MM-dd');
  
  if (currentStreakData.lastActiveDate === today) return currentStreakData;
  
  const newData = { ...currentStreakData };
  
  if (currentStreakData.lastActiveDate === yesterday) {
    // Streak continues potentially, but we wait for today's completion
  } else if (currentStreakData.lastActiveDate) {
    // Gap detected
    // In a real app we'd check if they missed days
    // For now, if it's not yesterday, streak resets unless frozen
    // (Simplified for MVP)
    if (currentStreakData.lastActiveDate !== yesterday) {
       newData.currentStreak = 0;
    }
  }
  
  newData.lastActiveDate = today;
  return newData;
};

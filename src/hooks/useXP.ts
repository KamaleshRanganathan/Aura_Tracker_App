import { useStorage } from './useStorage';
import { getLevelFromXP, XP_VALUES } from '../utils/xpLogic';
import { format } from 'date-fns';

export interface XPData {
  totalXP: number;
  currentLevel: number;
  todayXP: number;
  todayDate: string;
  xpHistory: Record<string, number>;
}

export function useXP() {
  const today = format(new Date(), 'yyyy-MM-dd');
  const [xp, setXP] = useStorage<XPData>('aura_xp', {
    totalXP: 0,
    currentLevel: 1,
    todayXP: 0,
    todayDate: today,
    xpHistory: {}
  });

  const awardXP = (amount: number) => {
    setXP(prev => {
      const newTotal = prev.totalXP + amount;
      const newToday = prev.todayDate === today ? prev.todayXP + amount : amount;
      const levelInfo = getLevelFromXP(newTotal);
      
      return {
        ...prev,
        totalXP: newTotal,
        todayXP: newToday,
        todayDate: today,
        currentLevel: levelInfo.level,
        xpHistory: { ...prev.xpHistory, [today]: newToday }
      };
    });
  };

  return { xp, awardXP };
}

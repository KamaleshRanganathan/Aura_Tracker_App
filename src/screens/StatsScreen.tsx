import { motion } from 'motion/react';
import { Flame, Trophy, Zap, Target, Calendar, BarChart2 } from 'lucide-react';
import { useStreak } from '@/hooks/useStreak';
import { useXP } from '@/hooks/useXP';
import { useTasks } from '@/hooks/useTasks';
import { LEVELS, getNextLevel } from '@/utils/xpLogic';
import { cn } from '@/lib/utils';
import { format, startOfWeek, addDays } from 'date-fns';

export default function StatsScreen() {
  const { streak } = useStreak();
  const { xp } = useXP();
  const { tasks } = useTasks();

  const currentLevelInfo = LEVELS.find(l => l.level === xp.currentLevel) || LEVELS[0];
  const nextLevelInfo = getNextLevel(xp.currentLevel);
  
  const xpProgress = nextLevelInfo 
    ? ((xp.totalXP - currentLevelInfo.xpRequired) / (nextLevelInfo.xpRequired - currentLevelInfo.xpRequired)) * 100
    : 100;

  const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  return (
    <div className="min-h-screen pb-32 px-6 pt-12 space-y-8">
      <header>
        <h1 className="text-3xl font-black tracking-tight mb-2">Progress</h1>
        <p className="text-text-2 text-sm">Your journey to mastery</p>
      </header>

      {/* Streak Card */}
      <section className="aura-card p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-amber/10 rounded-2xl flex items-center justify-center text-amber">
            <Flame size={32} />
          </div>
          <div>
            <h3 className="text-2xl font-black text-amber">{streak.currentStreak}</h3>
            <p className="text-[10px] uppercase font-bold text-text-3 tracking-widest">Current Streak</p>
          </div>
        </div>
        <div className="text-right">
          <h3 className="text-xl font-black text-text-2">{streak.bestStreak}</h3>
          <p className="text-[10px] uppercase font-bold text-text-3 tracking-widest">Best Streak</p>
        </div>
      </section>

      {/* Level Card */}
      <section className="aura-card p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-violet/10 rounded-2xl flex items-center justify-center text-violet">
            <Trophy size={32} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-violet text-white text-[10px] font-black px-2 py-0.5 rounded-md">LVL {xp.currentLevel}</span>
              <h3 className="text-xl font-black">{currentLevelInfo.title}</h3>
            </div>
            <p className="text-[10px] uppercase font-bold text-text-3 tracking-widest mt-1">Total XP: {xp.totalXP}</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-text-3">
            <span>Level Progress</span>
            <span>{nextLevelInfo ? `${Math.round(nextLevelInfo.xpRequired - xp.totalXP)} XP to Next` : 'Max Level'}</span>
          </div>
          <div className="h-3 bg-border rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${xpProgress}%` }}
              className="h-full bg-gradient-to-r from-violet to-violet-light"
            />
          </div>
        </div>
      </section>

      {/* Weekly Heatmap */}
      <section className="aura-card p-6">
        <h3 className="text-[10px] uppercase font-bold text-text-3 tracking-widest mb-6 flex items-center gap-2">
          <Calendar size={14} />
          Weekly Activity
        </h3>
        <div className="flex justify-between">
          {weekDays.map((day, i) => {
            const isToday = format(day, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');
            // Mocking completion for heatmap
            const intensity = i === 0 ? 'bg-emerald' : i === 1 ? 'bg-violet' : i === 2 ? 'bg-violet/50' : 'bg-border';
            
            return (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className={cn(
                  "w-8 h-8 rounded-lg transition-all",
                  intensity,
                  isToday && "ring-2 ring-violet ring-offset-2 ring-offset-bg"
                )} />
                <span className="text-[10px] font-bold text-text-3 uppercase">{format(day, 'EEE')[0]}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="aura-card p-4">
          <Zap size={16} className="text-amber mb-2" />
          <h4 className="text-xl font-black">{xp.totalXP}</h4>
          <p className="text-[10px] uppercase font-bold text-text-3 tracking-widest">Lifetime XP</p>
        </div>
        <div className="aura-card p-4">
          <Target size={16} className="text-emerald mb-2" />
          <h4 className="text-xl font-black">124</h4>
          <p className="text-[10px] uppercase font-bold text-text-3 tracking-widest">Tasks Done</p>
        </div>
        <div className="aura-card p-4">
          <BarChart2 size={16} className="text-violet mb-2" />
          <h4 className="text-xl font-black">92%</h4>
          <p className="text-[10px] uppercase font-bold text-text-3 tracking-widest">Success Rate</p>
        </div>
        <div className="aura-card p-4">
          <Zap size={16} className="text-rose mb-2" />
          <h4 className="text-xl font-black">9 AM</h4>
          <p className="text-[10px] uppercase font-bold text-text-3 tracking-widest">Peak Hour</p>
        </div>
      </div>
    </div>
  );
}

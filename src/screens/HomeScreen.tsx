import { motion, AnimatePresence } from 'motion/react';
import { Plus, Flame, Zap, CheckCircle2 } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { format } from 'date-fns';
import confetti from 'canvas-confetti';

import TaskCard from '@/components/TaskCard';
import AddTaskModal from '@/components/AddTaskModal';
import NotesSheet from '@/components/NotesSheet';
import StreakFlame from '@/components/StreakFlame';
import XPToast from '@/components/XPToast';
import CelebrationModal from '@/components/CelebrationModal';

import { useTasks, Task } from '@/hooks/useTasks';
import { useStreak } from '@/hooks/useStreak';
import { useXP } from '@/hooks/useXP';
import { getTimeGreeting } from '@/utils/timeHelpers';
import { XP_VALUES } from '@/utils/xpLogic';
import { cn } from '@/lib/utils';

export default function HomeScreen() {
  const { tasks, addTask, toggleTask, updateTask } = useTasks();
  const { streak, incrementStreak } = useStreak();
  const { xp, awardXP } = useXP();
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedTaskForNotes, setSelectedTaskForNotes] = useState<Task | null>(null);
  const [showXPToast, setShowXPToast] = useState(false);
  const [lastXPAmount, setLastXPAmount] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  
  const nowIndicatorRef = useRef<HTMLDivElement>(null);

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  useEffect(() => {
    if (nowIndicatorRef.current) {
      nowIndicatorRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  const handleToggleTask = (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    if (!task.completed) {
      // Completing
      navigator.vibrate(100);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#7C3AED', '#10B981', '#F59E0B']
      });
      
      const amount = XP_VALUES.COMPLETE_TASK;
      setLastXPAmount(amount);
      setShowXPToast(true);
      awardXP(amount);

      // Check if all done
      if (completedCount + 1 === totalCount && totalCount > 0) {
        setTimeout(() => {
          setShowCelebration(true);
          incrementStreak();
          awardXP(XP_VALUES.ALL_TASKS_BONUS);
        }, 1000);
      }
    }
    
    toggleTask(id);
  };

  const hours = Array.from({ length: 24 }, (_, i) => i);
  const now = new Date();
  const nowPosition = (now.getHours() * 80) + (now.getMinutes() * (80 / 60));

  return (
    <div className="min-h-screen pb-32">
      {/* Fixed Header */}
      <header className="sticky top-0 z-40 bg-bg/95 backdrop-blur-xl safe-top border-b border-border/50 px-6 pb-4">
        <div className="flex justify-between items-start pt-4 mb-6">
          <div>
            <h1 className="text-2xl font-black tracking-tight">{getTimeGreeting()}</h1>
            <p className="text-text-2 text-sm font-medium">{format(new Date(), 'EEEE, MMMM do')}</p>
          </div>
          <div className="bg-surface-2 p-2 rounded-2xl border border-border">
            <StreakFlame count={streak.currentStreak} best={streak.bestStreak} />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-surface-2 rounded-2xl p-3 border border-border flex flex-col items-center">
            <Flame size={16} className="text-violet mb-1" />
            <span className="text-xs font-black text-violet">{streak.currentStreak} Day</span>
          </div>
          <div className="bg-surface-2 rounded-2xl p-3 border border-border flex flex-col items-center">
            <Zap size={16} className="text-amber mb-1" />
            <span className="text-xs font-black text-amber">{xp.todayXP} XP</span>
          </div>
          <div className="bg-surface-2 rounded-2xl p-3 border border-border flex flex-col items-center">
            <CheckCircle2 size={16} className="text-emerald mb-1" />
            <span className="text-xs font-black text-emerald">{completedCount}/{totalCount}</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-text-3">
            <span>Daily Progress</span>
            <span className="text-violet">{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-border rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className={cn(
                "h-full bg-gradient-to-r from-violet to-emerald transition-all duration-500",
                progress === 100 && "shadow-[0_0_15px_rgba(16,185,129,0.5)]"
              )}
            />
          </div>
        </div>
      </header>

      {/* Timeline */}
      <div className="relative mt-8 px-6">
        {/* Timeline Spine */}
        <div className="absolute left-10 top-0 bottom-0 w-0.5 bg-border/50" />
        
        {/* Hour Markers */}
        {hours.map((hour) => (
          <div key={hour} className="relative h-20 flex items-start">
            <span className="absolute left-0 text-[10px] font-mono text-text-3 w-8 text-right -translate-y-1/2">
              {hour === 0 ? '12 AM' : hour > 12 ? `${hour - 12} PM` : hour === 12 ? '12 PM' : `${hour} AM`}
            </span>
            <div className="absolute left-[39px] w-2 h-2 rounded-full bg-border -translate-y-1/2" />
          </div>
        ))}

        {/* Now Indicator */}
        <div 
          ref={nowIndicatorRef}
          style={{ top: `${nowPosition}px` }}
          className="absolute left-0 right-0 z-10 pointer-events-none"
        >
          <div className="relative flex items-center">
            <div className="bg-violet text-white text-[8px] font-black px-1.5 py-0.5 rounded-md ml-2 shadow-lg animate-pulse">
              NOW
            </div>
            <div className="flex-1 h-0.5 bg-violet/50 ml-1" />
          </div>
        </div>

        {/* Tasks on Timeline */}
        <div className="absolute inset-0 top-0 pointer-events-none">
          <div className="relative h-full pointer-events-auto">
            {tasks.map((task) => {
              const startHour = parseInt(task.startTime.split(':')[0]);
              const startMin = parseInt(task.startTime.split(':')[1]);
              const top = (startHour * 80) + (startMin * (80 / 60));
              
              return (
                <div 
                  key={task.id} 
                  style={{ position: 'absolute', top: `${top}px`, left: 0, right: 0 }}
                >
                  <TaskCard 
                    task={task} 
                    onToggle={handleToggleTask}
                    onOpenNotes={(t) => setSelectedTaskForNotes(t)}
                    onOpenMenu={(t) => console.log('Menu for', t)}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* FAB */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsAddModalOpen(true)}
        className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-br from-violet to-violet-light rounded-full flex items-center justify-center text-white z-50"
        style={{ boxShadow: '0 0 30px var(--primary-glow)' }}
      >
        <motion.div animate={{ rotate: isAddModalOpen ? 45 : 0 }}>
          <Plus size={32} />
        </motion.div>
      </motion.button>

      {/* Modals & Toasts */}
      <AddTaskModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onAdd={addTask}
      />
      
      <NotesSheet 
        isOpen={!!selectedTaskForNotes}
        onClose={() => setSelectedTaskForNotes(null)}
        task={selectedTaskForNotes}
        onUpdate={updateTask}
      />

      <XPToast 
        amount={lastXPAmount} 
        isVisible={showXPToast} 
        onComplete={() => setShowXPToast(false)} 
      />

      <CelebrationModal 
        isOpen={showCelebration}
        onClose={() => setShowCelebration(false)}
        streak={streak.currentStreak}
        xp={xp.todayXP}
      />
    </div>
  );
}

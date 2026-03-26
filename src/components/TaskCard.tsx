import { motion } from 'motion/react';
import { Check, FileText, MoreVertical } from 'lucide-react';
import { Task } from '@/hooks/useTasks';
import { cn } from '@/lib/utils';
import { formatTime, isTaskActive, getTaskProgress } from '@/utils/timeHelpers';
import { useEffect, useState } from 'react';

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onOpenNotes: (task: Task) => void;
  onOpenMenu: (task: Task) => void;
}

export default function TaskCard({ task, onToggle, onOpenNotes, onOpenMenu }: TaskCardProps) {
  const [progress, setProgress] = useState(0);
  const active = isTaskActive(task.startTime, task.endTime);

  useEffect(() => {
    if (active && !task.completed) {
      const interval = setInterval(() => {
        setProgress(getTaskProgress(task.startTime, task.endTime));
      }, 30000);
      setProgress(getTaskProgress(task.startTime, task.endTime));
      return () => clearInterval(interval);
    }
  }, [active, task.completed, task.startTime, task.endTime]);

  const categoryColors = {
    work: "bg-violet/20 text-violet",
    health: "bg-emerald/20 text-emerald",
    personal: "bg-amber/20 text-amber",
    learning: "bg-sky/20 text-sky",
    other: "bg-slate/20 text-slate",
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "aura-card p-4 ml-10 mb-4 relative overflow-hidden",
        active && !task.completed && "aura-card-active",
        task.completed && "aura-card-completed"
      )}
    >
      <div className="flex justify-between items-start mb-2">
        <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider", categoryColors[task.category])}>
          {task.category}
        </span>
        <span className="text-[11px] font-mono text-text-2">
          {formatTime(task.startTime)} - {formatTime(task.endTime)}
        </span>
      </div>

      <h3 className={cn("text-lg font-bold mb-1", task.completed && "line-through text-text-2")}>
        {task.name}
      </h3>
      
      {task.notes && (
        <p className="text-sm text-text-2 truncate mb-3">
          {task.notes}
        </p>
      )}

      {active && !task.completed && (
        <div className="w-full h-1.5 bg-border rounded-full overflow-hidden mb-4">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-gradient-to-r from-violet to-emerald"
          />
        </div>
      )}

      <div className="flex items-center gap-2 mt-2">
        <button
          onClick={() => onToggle(task.id)}
          className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all",
            task.completed 
              ? "bg-emerald text-white" 
              : "bg-surface-2 text-text-1 border border-border"
          )}
        >
          <Check size={14} />
          {task.completed ? "Done" : "Complete"}
        </button>

        <button 
          onClick={() => onOpenNotes(task)}
          className="p-2 text-text-2 hover:text-text-1 transition-colors"
        >
          <FileText size={18} />
        </button>

        <button 
          onClick={() => onOpenMenu(task)}
          className="p-2 text-text-2 hover:text-text-1 transition-colors ml-auto"
        >
          <MoreVertical size={18} />
        </button>
      </div>

      {task.completed && (
        <div className="absolute top-2 right-2 text-emerald">
          <Check size={20} strokeWidth={3} />
        </div>
      )}
    </motion.div>
  );
}

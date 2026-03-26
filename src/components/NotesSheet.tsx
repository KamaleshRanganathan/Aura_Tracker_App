import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Check } from 'lucide-react';
import { useState, useEffect, FormEvent } from 'react';
import { Task, SubTask } from '@/hooks/useTasks';
import { cn } from '@/lib/utils';

interface NotesSheetProps {
  isOpen: boolean;
  onClose: () => void;
  task: Task | null;
  onUpdate: (id: string, updates: Partial<Task>) => void;
}

export default function NotesSheet({ isOpen, onClose, task, onUpdate }: NotesSheetProps) {
  const [newSubtask, setNewSubtask] = useState('');
  const [localNotes, setLocalNotes] = useState('');

  useEffect(() => {
    if (task) {
      setLocalNotes(task.notes);
    }
  }, [task]);

  if (!task) return null;

  const handleAddSubtask = (e: FormEvent) => {
    e.preventDefault();
    if (!newSubtask) return;
    
    const sub: SubTask = {
      id: crypto.randomUUID(),
      text: newSubtask,
      done: false
    };
    
    onUpdate(task.id, { subTasks: [...task.subTasks, sub] });
    setNewSubtask('');
  };

  const toggleSubtask = (subId: string) => {
    const updated = task.subTasks.map(s => 
      s.id === subId ? { ...s, done: !s.done } : s
    );
    onUpdate(task.id, { subTasks: updated });
    
    // Trigger XP toast logic would go here in the screen
  };

  const handleNotesChange = (val: string) => {
    setLocalNotes(val);
    // Debounced save would be better, but for now:
    onUpdate(task.id, { notes: val });
  };

  const completedSubtasks = task.subTasks.filter(s => s.done).length;
  const subtaskProgress = task.subTasks.length > 0 
    ? (completedSubtasks / task.subTasks.length) * 100 
    : 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 bg-surface rounded-t-[28px] z-[70] safe-bottom p-6 max-w-md mx-auto h-[80vh] flex flex-col"
          >
            <div className="w-12 h-1 bg-border rounded-full mx-auto mb-6 shrink-0" />
            
            <div className="flex justify-between items-center mb-6 shrink-0">
              <h2 className="text-xl font-extrabold truncate pr-4">{task.name}</h2>
              <button onClick={onClose} className="p-2 text-text-3">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar space-y-8 pb-10">
              <section>
                <div className="flex justify-between items-end mb-2">
                  <h3 className="text-[10px] uppercase font-bold text-text-3 tracking-widest">Sub-tasks</h3>
                  <span className="text-[10px] font-bold text-violet">{completedSubtasks}/{task.subTasks.length}</span>
                </div>
                <div className="w-full h-1 bg-border rounded-full overflow-hidden mb-4">
                  <motion.div 
                    animate={{ width: `${subtaskProgress}%` }}
                    className="h-full bg-violet"
                  />
                </div>

                <div className="space-y-2">
                  {task.subTasks.map((sub) => (
                    <div 
                      key={sub.id}
                      onClick={() => toggleSubtask(sub.id)}
                      className="flex items-center gap-3 p-3 bg-surface-2 rounded-xl border border-border cursor-pointer"
                    >
                      <div className={cn(
                        "w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors",
                        sub.done ? "bg-emerald border-emerald" : "border-border"
                      )}>
                        {sub.done && <Check size={14} className="text-white" />}
                      </div>
                      <span className={cn(
                        "text-sm transition-all",
                        sub.done ? "text-text-3 line-through" : "text-text-1"
                      )}>
                        {sub.text}
                      </span>
                    </div>
                  ))}
                  
                  <form onSubmit={handleAddSubtask} className="flex gap-2 mt-4">
                    <input
                      type="text"
                      placeholder="Add subtask..."
                      value={newSubtask}
                      onChange={(e) => setNewSubtask(e.target.value)}
                      className="flex-1 bg-surface-2 border border-border rounded-xl px-4 py-2 text-sm focus:border-violet transition-colors"
                    />
                    <button 
                      type="submit"
                      className="bg-violet text-white p-2 rounded-xl"
                    >
                      <Plus size={20} />
                    </button>
                  </form>
                </div>
              </section>

              <section>
                <h3 className="text-[10px] uppercase font-bold text-text-3 tracking-widest mb-4">Notes</h3>
                <textarea
                  value={localNotes}
                  onChange={(e) => handleNotesChange(e.target.value)}
                  placeholder="Write something..."
                  className="w-full bg-surface-2 border border-border rounded-xl p-4 text-sm min-h-[200px] focus:border-violet transition-colors resize-none"
                />
              </section>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

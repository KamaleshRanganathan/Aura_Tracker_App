import { motion, AnimatePresence } from 'motion/react';
import { X, Bell } from 'lucide-react';
import { useState, FormEvent } from 'react';
import { cn } from '@/lib/utils';

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (task: any) => void;
}

export default function AddTaskModal({ isOpen, onClose, onAdd }: AddTaskModalProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('work');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('10:00');
  const [priority, setPriority] = useState('medium');
  const [notes, setNotes] = useState('');
  const [reminder, setReminder] = useState(false);

  const categories = ['work', 'health', 'personal', 'learning', 'other'];
  const priorities = ['low', 'medium', 'high'];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name) return;
    
    onAdd({
      name,
      category,
      startTime,
      endTime,
      priority,
      notes,
      reminder,
      reminderMinutes: 15
    });
    
    setName('');
    onClose();
  };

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
            className="fixed bottom-0 left-0 right-0 bg-surface rounded-t-[28px] z-[70] safe-bottom p-6 max-w-md mx-auto"
          >
            <div className="w-12 h-1 bg-border rounded-full mx-auto mb-6" />
            
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-extrabold">New Task</h2>
              <button onClick={onClose} className="p-2 text-text-3">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  autoFocus
                  type="text"
                  placeholder="What's the task?"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-transparent text-xl font-bold placeholder:text-text-3 border-b border-border pb-2 focus:border-violet transition-colors"
                />
              </div>

              <div className="overflow-x-auto no-scrollbar flex gap-2 pb-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={cn(
                      "px-4 py-2 rounded-full text-xs font-bold capitalize transition-all whitespace-nowrap",
                      category === cat 
                        ? "bg-violet text-white" 
                        : "bg-surface-2 text-text-2 border border-border"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-text-3">Start Time</label>
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full bg-surface-2 border border-border rounded-xl p-3 text-sm font-mono focus:border-violet transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-text-3">End Time</label>
                  <input
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full bg-surface-2 border border-border rounded-xl p-3 text-sm font-mono focus:border-violet transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-text-3">Priority</label>
                <div className="flex gap-2">
                  {priorities.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPriority(p)}
                      className={cn(
                        "flex-1 py-2 rounded-xl text-xs font-bold capitalize transition-all",
                        priority === p 
                          ? "bg-surface-2 border-2 border-violet text-violet" 
                          : "bg-surface-2 border border-border text-text-2"
                      )}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-text-3">Notes (Optional)</label>
                <textarea
                  placeholder="Add notes or description..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  className="w-full bg-surface-2 border border-border rounded-xl p-3 text-sm focus:border-violet transition-colors resize-none"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell size={18} className={reminder ? "text-violet" : "text-text-3"} />
                  <span className="text-sm font-medium">Remind me</span>
                </div>
                <button
                  type="button"
                  onClick={() => setReminder(!reminder)}
                  className={cn(
                    "w-12 h-6 rounded-full transition-colors relative",
                    reminder ? "bg-violet" : "bg-border"
                  )}
                >
                  <motion.div
                    animate={{ x: reminder ? 26 : 2 }}
                    className="absolute top-1 left-0 w-4 h-4 bg-white rounded-full shadow-sm"
                  />
                </button>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-violet to-violet-light text-white font-extrabold py-4 rounded-2xl shadow-[0_0_30px_rgba(124,58,237,0.4)]"
              >
                Add to Schedule
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

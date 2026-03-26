import { useStorage } from './useStorage';
import { format } from 'date-fns';

export interface SubTask {
  id: string;
  text: string;
  done: boolean;
}

export interface Task {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  category: 'work' | 'health' | 'personal' | 'learning' | 'other';
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
  completedAt: string | null;
  notes: string;
  subTasks: SubTask[];
  reminder: boolean;
  reminderMinutes: number;
}

export function useTasks() {
  const today = format(new Date(), 'yyyy-MM-dd');
  const storageKey = `aura_tasks_${today}`;
  const [tasks, setTasks] = useStorage<Task[]>(storageKey, []);

  const addTask = (task: Omit<Task, 'id' | 'completed' | 'completedAt' | 'subTasks'>) => {
    const newTask: Task = {
      ...task,
      id: crypto.randomUUID(),
      completed: false,
      completedAt: null,
      subTasks: [],
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => {
      if (t.id === id) {
        const completed = !t.completed;
        return {
          ...t,
          completed,
          completedAt: completed ? new Date().toISOString() : null
        };
      }
      return t;
    }));
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return { tasks, addTask, toggleTask, updateTask, deleteTask };
}

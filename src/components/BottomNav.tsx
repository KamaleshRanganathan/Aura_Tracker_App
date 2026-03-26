import { motion } from 'motion/react';
import { Home, BarChart2, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Today' },
    { id: 'stats', icon: BarChart2, label: 'Progress' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface/95 backdrop-blur-xl border-t border-border safe-bottom z-50">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="relative flex flex-col items-center justify-center w-full h-full"
            >
              <motion.div
                whileTap={{ scale: 0.8 }}
                className={cn(
                  "transition-colors duration-200",
                  isActive ? "text-violet" : "text-text-3"
                )}
              >
                <Icon size={24} />
              </motion.div>
              <span className={cn(
                "text-[10px] mt-1 font-medium transition-colors duration-200",
                isActive ? "text-violet" : "text-text-3"
              )}>
                {tab.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-1 w-1 h-1 rounded-full bg-violet"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

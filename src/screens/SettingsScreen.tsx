import { motion } from 'motion/react';
import { User, Bell, Shield, Database, Info, ChevronRight, LogOut } from 'lucide-react';
import { useStorage } from '@/hooks/useStorage';
import { cn } from '@/lib/utils';

export default function SettingsScreen() {
  const [user, setUser] = useStorage('aura_user', {
    name: 'Aura User',
    wakeTime: '06:00',
    sleepTime: '23:00',
    notificationsEnabled: true,
    reminderMinutes: 15,
    theme: 'violet'
  });

  const [streakData, setStreakData] = useStorage('aura_streak', null);

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
      window.localStorage.clear();
      window.location.reload();
    }
  };

  const SettingItem = ({ icon: Icon, label, value, color = "text-text-2" }: any) => (
    <div className="flex items-center justify-between p-4 hover:bg-surface-2 transition-colors cursor-pointer group">
      <div className="flex items-center gap-4">
        <div className={cn("w-10 h-10 rounded-xl bg-surface-2 flex items-center justify-center", color)}>
          <Icon size={20} />
        </div>
        <div>
          <p className="text-sm font-bold">{label}</p>
          {value && <p className="text-xs text-text-3">{value}</p>}
        </div>
      </div>
      <ChevronRight size={18} className="text-text-3 group-hover:text-text-2 transition-colors" />
    </div>
  );

  return (
    <div className="min-h-screen pb-32 px-6 pt-12 space-y-8">
      <header>
        <h1 className="text-3xl font-black tracking-tight mb-2">Settings</h1>
        <p className="text-text-2 text-sm">Personalize your ritual</p>
      </header>

      <div className="space-y-6">
        <section>
          <h3 className="text-[10px] uppercase font-bold text-text-3 tracking-widest mb-3 ml-4">Profile</h3>
          <div className="aura-card overflow-hidden">
            <div className="p-4 border-b border-border flex items-center gap-4">
              <div className="w-14 h-14 bg-violet rounded-2xl flex items-center justify-center text-white text-2xl font-black">
                {user.name[0]}
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  value={user.name}
                  onChange={(e) => setUser({ ...user, name: e.target.value })}
                  className="bg-transparent font-black text-lg w-full"
                />
                <p className="text-xs text-text-3">Tap to edit name</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-[10px] uppercase font-bold text-text-3 tracking-widest mb-3 ml-4">Schedule</h3>
          <div className="aura-card overflow-hidden divide-y divide-border">
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-surface-2 flex items-center justify-center text-amber">
                  <User size={20} />
                </div>
                <p className="text-sm font-bold">Wake Time</p>
              </div>
              <input 
                type="time" 
                value={user.wakeTime}
                onChange={(e) => setUser({ ...user, wakeTime: e.target.value })}
                className="bg-surface-2 border border-border rounded-lg px-2 py-1 text-sm font-mono"
              />
            </div>
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-surface-2 flex items-center justify-center text-violet">
                  <User size={20} />
                </div>
                <p className="text-sm font-bold">Sleep Time</p>
              </div>
              <input 
                type="time" 
                value={user.sleepTime}
                onChange={(e) => setUser({ ...user, sleepTime: e.target.value })}
                className="bg-surface-2 border border-border rounded-lg px-2 py-1 text-sm font-mono"
              />
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-[10px] uppercase font-bold text-text-3 tracking-widest mb-3 ml-4">Appearance</h3>
          <div className="aura-card p-4">
            <div className="flex justify-between items-center mb-4">
              <p className="text-sm font-bold">App Theme</p>
              <span className="text-xs text-text-3 capitalize">{user.theme || 'violet'}</span>
            </div>
            <div className="flex justify-between gap-2">
              {[
                { id: 'violet', color: '#7C3AED' },
                { id: 'emerald', color: '#10B981' },
                { id: 'amber', color: '#F59E0B' },
                { id: 'rose', color: '#F43F5E' },
                { id: 'sky', color: '#0EA5E9' }
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setUser({ ...user, theme: t.id })}
                  className={cn(
                    "w-10 h-10 rounded-full border-2 transition-all",
                    (user.theme === t.id || (!user.theme && t.id === 'violet')) 
                      ? "border-white scale-110 shadow-lg" 
                      : "border-transparent"
                  )}
                  style={{ backgroundColor: t.color }}
                />
              ))}
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-[10px] uppercase font-bold text-text-3 tracking-widest mb-3 ml-4">Preferences</h3>
          <div className="aura-card overflow-hidden divide-y divide-border">
            <SettingItem icon={Bell} label="Notifications" value={user.notificationsEnabled ? "Enabled" : "Disabled"} color="text-emerald" />
            <SettingItem icon={Shield} label="Privacy & Security" value="Local storage only" />
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-surface-2 flex items-center justify-center text-amber">
                  <Shield size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold">Streak Freezes</p>
                  <p className="text-xs text-text-3">{streakData?.freezesAvailable || 0} available</p>
                </div>
              </div>
              <span className="text-xl">🧊</span>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-[10px] uppercase font-bold text-text-3 tracking-widest mb-3 ml-4">System</h3>
          <div className="aura-card overflow-hidden divide-y divide-border">
            <div onClick={handleReset} className="flex items-center justify-between p-4 hover:bg-rose/5 transition-colors cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-rose/10 flex items-center justify-center text-rose">
                  <Database size={20} />
                </div>
                <p className="text-sm font-bold text-rose">Reset All Data</p>
              </div>
              <ChevronRight size={18} className="text-rose/50" />
            </div>
            <SettingItem icon={Info} label="About Aura" value="Version 1.0.0" />
          </div>
        </section>

        <div className="text-center pt-4">
          <p className="text-[10px] font-bold text-text-3 uppercase tracking-[0.2em]">Build Your Daily Ritual</p>
        </div>
      </div>
    </div>
  );
}

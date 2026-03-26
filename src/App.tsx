import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import BottomNav from './components/BottomNav';
import HomeScreen from './screens/HomeScreen';
import StatsScreen from './screens/StatsScreen';
import SettingsScreen from './screens/SettingsScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import InstallBanner from './components/InstallBanner';
import { useStorage } from './hooks/useStorage';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [user, setUser] = useStorage('aura_user', {
    name: '',
    wakeTime: '06:00',
    sleepTime: '23:00',
    notificationsEnabled: true,
    reminderMinutes: 15,
    onboardingComplete: false,
    theme: 'violet'
  });

  useEffect(() => {
    const theme = user.theme || 'violet';
    console.log('Applying theme:', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [user.theme]);

  const handleOnboardingComplete = (name: string) => {
    setUser({ ...user, name, onboardingComplete: true, theme: 'violet' });
  };

  if (!user.onboardingComplete) {
    return <OnboardingScreen onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="max-w-md mx-auto bg-bg min-h-screen relative shadow-2xl overflow-x-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'home' && <HomeScreen />}
          {activeTab === 'stats' && <StatsScreen />}
          {activeTab === 'settings' && <SettingsScreen />}
        </motion.div>
      </AnimatePresence>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      <InstallBanner />
    </div>
  );
}

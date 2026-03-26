import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { ArrowRight, Sparkles, Zap, Flame } from 'lucide-react';

interface OnboardingScreenProps {
  onComplete: (name: string) => void;
}

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');

  const slides = [
    {
      title: "Aura",
      subtitle: "Turn your day into a game",
      icon: Sparkles,
      color: "text-violet",
      bg: "bg-violet/10"
    },
    {
      title: "Build Rituals",
      subtitle: "Build streaks, earn XP, level up",
      icon: Flame,
      color: "text-amber",
      bg: "bg-amber/10"
    },
    {
      title: "Get Started",
      subtitle: "What should we call you?",
      icon: Zap,
      color: "text-emerald",
      bg: "bg-emerald/10"
    }
  ];

  const handleNext = () => {
    if (step < slides.length - 1) {
      setStep(step + 1);
    } else if (name.trim()) {
      onComplete(name);
    }
  };

  const currentSlide = slides[step];
  const Icon = currentSlide.icon;

  return (
    <div className="fixed inset-0 bg-bg z-[200] flex flex-col p-8 safe-top safe-bottom">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            className="flex flex-col items-center"
          >
            <div className={`w-24 h-24 ${currentSlide.bg} rounded-[32px] flex items-center justify-center ${currentSlide.color} mb-8`}>
              <Icon size={48} />
            </div>
            
            <h1 className="text-4xl font-black mb-4">{currentSlide.title}</h1>
            <p className="text-text-2 text-lg mb-12 max-w-[240px]">{currentSlide.subtitle}</p>

            {step === 2 && (
              <motion.input
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                autoFocus
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-surface-2 border border-border rounded-2xl px-6 py-4 w-full max-w-xs text-center font-bold text-xl focus:border-violet transition-colors mb-8"
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex flex-col items-center gap-6">
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 rounded-full transition-all duration-300 ${i === step ? 'w-8 bg-violet' : 'w-2 bg-border'}`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          disabled={step === 2 && !name.trim()}
          className="w-full bg-violet text-white font-black py-5 rounded-2xl flex items-center justify-center gap-2 shadow-xl disabled:opacity-50 disabled:scale-100 active:scale-95 transition-all"
        >
          {step === 2 ? 'Start My Ritual' : 'Continue'}
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}

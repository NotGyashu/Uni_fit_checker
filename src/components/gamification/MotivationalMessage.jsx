import { motion, AnimatePresence } from 'framer-motion';
import { useFormContext } from '../../context/FormContext';
import { useFormNavigation } from '../../hooks/useFormNavigation';
import { useMemo } from 'react';

const stepMessages = {
  1: [
    { emoji: '👋', message: "Great start! Let's find your perfect university match." },
    { emoji: '🎯', message: "Your journey to the perfect university begins here!" },
  ],
  2: [
    { emoji: '🌍', message: "Dream big! The world is your classroom." },
    { emoji: '✨', message: "Exciting destinations await you!" },
  ],
  3: [
    { emoji: '💡', message: "Smart planning leads to amazing opportunities!" },
    { emoji: '🎓', message: "We'll find options that fit your budget perfectly." },
  ],
  4: [
    { emoji: '📊', message: "Your scores tell part of your story." },
    { emoji: '🌟', message: "Remember: holistic admissions look beyond numbers!" },
  ],
  5: [
    { emoji: '⭐', message: "This is where you shine! Show us what makes you unique." },
    { emoji: '🏆', message: "Universities love well-rounded students like you!" },
  ],
  6: [
    { emoji: '🔓', message: "Almost there! Just a few details to unlock your matches." },
    { emoji: '🎉', message: "Your personalized recommendations are being prepared..." },
  ],
};

const milestoneMessages = {
  25: { emoji: '🎉', message: "Quarter way there! You're doing amazing!" },
  50: { emoji: '🚀', message: "Halfway done! Your university matches are taking shape!" },
  75: { emoji: '🏁', message: "So close! The finish line is in sight!" },
};

const contextMessages = {
  highGPA: { emoji: '🌟', message: "Impressive academics! Top universities are within reach!" },
  multipleAchievements: { emoji: '🏆', message: "Wow! You've got an incredible profile!" },
  budgetConscious: { emoji: '💶', message: "Great news: there are amazing affordable options worldwide!" },
  multipleDestinations: { emoji: '🌎', message: "Love your adventurous spirit! Multiple destinations = more opportunities!" },
};

export default function MotivationalMessage() {
  const { state } = useFormContext();
  const { currentStep, progress } = useFormNavigation();
  
  const message = useMemo(() => {
    const { answers } = state;
    
    // Check for milestone messages first
    if (progress >= 75 && progress < 80) return milestoneMessages[75];
    if (progress >= 50 && progress < 55) return milestoneMessages[50];
    if (progress >= 25 && progress < 30) return milestoneMessages[25];
    
    // Check for context-specific messages
    if (['90-95', '95+', 'gpa_3.5-4.0'].includes(answers.gpa)) {
      return contextMessages.highGPA;
    }
    if (answers.achievements?.length >= 2) {
      return contextMessages.multipleAchievements;
    }
    if (answers.destinations?.length >= 3) {
      return contextMessages.multipleDestinations;
    }
    
    // Default to step messages
    const messages = stepMessages[currentStep] || stepMessages[1];
    const randomIndex = Math.floor(Date.now() / 10000) % messages.length;
    return messages[randomIndex];
  }, [currentStep, progress, state.answers]);
  
  return (
    <motion.div
      className="mt-6 text-center"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={message.message}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm"
        >
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-xl"
          >
            {message.emoji}
          </motion.span>
          <span className="text-sm text-gray-600">{message.message}</span>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

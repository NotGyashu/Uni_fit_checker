import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAchievements } from '../../hooks/useAchievements';
import { useFormContext } from '../../context/FormContext';
import { Trophy, X, Sparkles } from 'lucide-react';

const toastVariants = {
  hidden: { opacity: 0, x: 100, scale: 0.9 },
  visible: { 
    opacity: 1, 
    x: 0, 
    scale: 1,
    transition: { type: 'spring', damping: 20, stiffness: 300 }
  },
  exit: { opacity: 0, x: 100, scale: 0.9 }
};

export default function AchievementToast() {
  const { checkAchievements, unlockAchievement } = useAchievements();
  const { state } = useFormContext();
  const [visibleAchievement, setVisibleAchievement] = useState(null);
  const isInitialMount = useRef(true);
  const [shownInSession, setShownInSession] = useState(() => {
    // Track achievements shown in current browser session
    const stored = sessionStorage.getItem('shown-achievements');
    return stored ? JSON.parse(stored) : [];
  });
  
  // Skip showing toasts on initial mount to prevent showing old achievements on refresh
  useEffect(() => {
    if (isInitialMount.current) {
      // If there are already unlocked achievements, we're loading from storage
      // Mark them as shown to prevent toasts on refresh
      if (state.unlockedAchievements && state.unlockedAchievements.length > 0) {
        const allUnlocked = [...shownInSession, ...state.unlockedAchievements];
        const unique = [...new Set(allUnlocked)];
        setShownInSession(unique);
        sessionStorage.setItem('shown-achievements', JSON.stringify(unique));
      }
      isInitialMount.current = false;
    }
  }, [state.unlockedAchievements]);
  
  // Check and show new achievements
  useEffect(() => {
    // Don't show toasts on initial mount
    if (isInitialMount.current) return;
    
    if (checkAchievements.length > 0) {
      // Only show achievement if not already shown in this session
      const achievement = checkAchievements.find(a => !shownInSession.includes(a.id));
      
      if (achievement) {
        unlockAchievement(achievement.id);
        setVisibleAchievement(achievement);
        
        // Mark as shown in session
        const updatedShown = [...shownInSession, achievement.id];
        setShownInSession(updatedShown);
        sessionStorage.setItem('shown-achievements', JSON.stringify(updatedShown));
      }
    }
  }, [checkAchievements, unlockAchievement, shownInSession]);
  
  // Auto-hide toast after 1 second
  useEffect(() => {
    if (visibleAchievement) {
      const timer = setTimeout(() => {
        setVisibleAchievement(null);
      }, 1000);
      
      return () => clearTimeout(timer);
    }
  }, [visibleAchievement]);
  
  return (
    <AnimatePresence>
      {visibleAchievement && (
        <motion.div
          variants={toastVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed top-6 right-6 z-50 max-w-[400px]"
        >
          <div className="glass-card rounded-2xl shadow-2xl p-4 flex items-center gap-4 min-w-[320px] border border-orange-200/50">
            {/* Achievement icon */}
            <motion.div
              className="w-14 h-14 rounded-xl bg-gradient-to-br from-hot-500 to-cold-600 flex items-center justify-center"
              animate={{
                rotate: [0, -10, 10, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{ duration: 0.5 }}
            >
              <Trophy className="w-7 h-7 text-white" />
            </motion.div>
            
            {/* Content */}
            <div className="flex-1">
              <p className="text-xs font-display font-semibold uppercase tracking-wide bg-gradient-to-r from-hot-600 to-cold-600 bg-clip-text text-transparent">
                Achievement Unlocked!
              </p>
              <p className="font-display font-bold text-gray-800">{visibleAchievement.title}</p>
              <p className="text-sm text-gray-500">{visibleAchievement.description}</p>
            </div>
            
            {/* Close button */}
            <button
              onClick={() => setVisibleAchievement(null)}
              className="text-gray-400 hover:text-gray-600 p-1 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {/* Decorative sparkles */}
          <motion.div
            className="absolute -top-2 -left-2"
            animate={{ y: [-20, -40], opacity: [1, 0], rotate: -15 }}
            transition={{ duration: 1 }}
          >
            <Sparkles className="w-5 h-5 text-hot-500" />
          </motion.div>
          <motion.div
            className="absolute -top-2 -right-2"
            animate={{ y: [-20, -40], opacity: [1, 0], rotate: 15 }}
            transition={{ duration: 1, delay: 0.1 }}
          >
            <Sparkles className="w-5 h-5 text-cold-500" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
      

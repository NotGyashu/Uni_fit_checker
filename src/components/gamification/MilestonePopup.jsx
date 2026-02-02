import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFormContext } from '../../context/FormContext';
import { useConfetti } from '../../hooks/useConfetti';

const milestoneData = {
  25: {
    title: '🌱 Journey Started!',
    subtitle: "You're 25% through your university discovery journey!",
    fact: 'Did you know? Harvard receives over 60,000 applications each year!',
    color: 'from-green-400 to-emerald-500',
  },
  50: {
    title: '🚀 Halfway There!',
    subtitle: 'Amazing progress! Your profile is taking shape.',
    fact: 'Fun fact: MIT admits only about 3% of applicants, but there are amazing universities with higher acceptance rates!',
    color: 'from-blue-400 to-indigo-500',
  },
  75: {
    title: '🏁 Almost Done!',
    subtitle: 'The finish line is in sight! Just a few more questions.',
    fact: 'Pro tip: Universities value authentic applications over perfect ones.',
    color: 'from-purple-400 to-pink-500',
  },
  100: {
    title: '🎉 Congratulations!',
    subtitle: "You've completed your profile! Time to discover your matches.",
    fact: 'Your personalized university recommendations are ready!',
    color: 'from-amber-400 to-orange-500',
  },
};

export default function MilestonePopup() {
  const { state, dispatch, ActionTypes } = useFormContext();
  const { milestoneReached, showConfetti } = state;
  const { triggerMilestoneConfetti } = useConfetti();
  
  // Trigger confetti when milestone popup shows
  useEffect(() => {
    if (milestoneReached && showConfetti) {
      triggerMilestoneConfetti();
    }
  }, [milestoneReached, showConfetti, triggerMilestoneConfetti]);
  
  const milestone = milestoneData[milestoneReached];
  
  const handleClose = () => {
    dispatch({ type: ActionTypes.HIDE_CONFETTI });
  };
  
  return (
    <AnimatePresence>
      {milestoneReached && milestone && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={handleClose}
          />
          
          {/* Popup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md mx-4"
          >
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
              {/* Header gradient */}
              <div className={`bg-gradient-to-r ${milestone.color} p-6 text-center text-white`}>
                <motion.h2
                  className="text-3xl font-bold mb-2"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 1, repeat: 2 }}
                >
                  {milestone.title}
                </motion.h2>
                <p className="text-white/90">{milestone.subtitle}</p>
              </div>
              
              {/* Content */}
              <div className="p-6">
                {/* Progress visualization */}
                <div className="flex justify-center mb-6">
                  <div className="flex items-center gap-2">
                    {[25, 50, 75, 100].map((m) => (
                      <motion.div
                        key={m}
                        className={`w-12 h-12 rounded-full flex items-center justify-center text-lg
                          ${milestoneReached >= m 
                            ? 'bg-gradient-to-br from-primary-500 to-purple-500 text-white' 
                            : 'bg-gray-100 text-gray-400'
                          }`}
                        initial={milestoneReached === m ? { scale: 0 } : {}}
                        animate={milestoneReached === m ? { scale: [0, 1.2, 1] } : {}}
                        transition={{ delay: 0.3, duration: 0.5 }}
                      >
                        {milestoneReached >= m ? '✓' : m + '%'}
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                {/* Fun fact */}
                <div className="bg-gray-50 rounded-xl p-4 mb-6">
                  <p className="text-sm text-gray-600 flex items-start gap-2">
                    <span className="text-lg">💡</span>
                    <span>{milestone.fact}</span>
                  </p>
                </div>
                
                {/* Continue button */}
                <motion.button
                  onClick={handleClose}
                  className="w-full btn-primary"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Keep Going! 🚀
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

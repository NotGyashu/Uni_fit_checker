import { motion, AnimatePresence } from 'framer-motion';
import { useFormNavigation } from '../../hooks/useFormNavigation';
import { useFieldValidation } from '../../hooks/useFieldValidation';
import { buttonVariants } from '../../utils/animations';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export default function NavigationButtons({ onSubmit }) {
  const { currentStep, totalSteps, canGoNext, canGoPrevious, goToNext, goToPrevious } = useFormNavigation();
  const { validateStep } = useFieldValidation();
  
  const isLastStep = currentStep === totalSteps;
  
  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (isLastStep && onSubmit) {
        onSubmit();
      } else {
        goToNext();
      }
    }
  };
  
  const handlePrevious = () => {
    goToPrevious();
  };
  
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mt-8 pt-6 border-t border-white/30">
      {/* Back button */}
      <AnimatePresence mode="wait">
        {canGoPrevious && (
          <motion.button
            key="back-button"
            onClick={handlePrevious}
            className="btn-secondary flex items-center gap-2 w-full sm:w-auto order-2 sm:order-1"
            variants={buttonVariants}
            initial="idle"
            whileHover="hover"
            whileTap="tap"
            exit={{ opacity: 0, x: -20 }}
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="font-display">Back</span>
          </motion.button>
        )}
      </AnimatePresence>
      
      {/* Spacer when no back button */}
      {!canGoPrevious && <div className="hidden sm:block" />}
      
      {/* Next/Submit button */}
      <motion.button
        onClick={handleNext}
        disabled={!canGoNext}
        className={`btn-primary flex items-center justify-center gap-2 w-full sm:w-auto order-1 sm:order-2
          ${!canGoNext ? 'opacity-50 cursor-not-allowed' : ''}`}
        variants={buttonVariants}
        initial="idle"
        whileHover={canGoNext ? "hover" : "idle"}
        whileTap={canGoNext ? "tap" : "idle"}
      >
        {isLastStep ? (
          <>
            <span className="font-display">Discover My Universities</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Sparkles className="w-5 h-5" />
            </motion.div>
          </>
        ) : (
          <>
            <span className="font-display">Continue</span>
            <ChevronRight className="w-5 h-5" />
          </>
        )}
      </motion.button>
      
      {/* Keyboard hint - desktop only */}
      <div className="hidden lg:block absolute bottom-2 right-4 text-xs text-gray-400">
        Press <kbd className="px-1.5 py-0.5 bg-white/50 rounded border border-white/30 text-gray-500">Enter</kbd> to continue
      </div>
    </div>
  );
}

import { motion, AnimatePresence } from 'framer-motion';
import { stepVariants } from '../../utils/animations';
import { useFormNavigation } from '../../hooks/useFormNavigation';
import { useAccessibility } from '../../hooks/useAccessibility';
import { useEffect } from 'react';

export default function StepContainer({ children }) {
  const { currentStep, direction } = useFormNavigation();
  const { stepRef, focusFirstElement, liveRegionProps } = useAccessibility();
  
  // Focus first element when step changes (skip on step 1 to prevent auto-scroll)
  useEffect(() => {
    if (currentStep > 1) {
      focusFirstElement();
    }
  }, [currentStep, focusFirstElement]);
  
  return (
    <>
      {/* Live region for screen readers */}
      <div {...liveRegionProps} />
      
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentStep}
          ref={stepRef}
          custom={direction}
          variants={stepVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="w-full"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  );
}

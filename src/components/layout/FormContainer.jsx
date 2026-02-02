import { motion } from 'framer-motion';
import Header from './Header';
import ProgressBar from './ProgressBar';
import StepIndicator from './StepIndicator';
import NavigationButtons from '../navigation/NavigationButtons';
import SwipeHandler from '../navigation/SwipeHandler';
import StepContainer from './StepContainer';
import MotivationalMessage from '../gamification/MotivationalMessage';
import MilestonePopup from '../gamification/MilestonePopup';
import AchievementToast from '../gamification/AchievementToast';
import { useFormNavigation } from '../../hooks/useFormNavigation';

export default function FormContainer({ children, onSubmit }) {
  const { currentStep, totalSteps } = useFormNavigation();
  const isResultsPage = currentStep > totalSteps;
  
  return (
    <div className="min-h-screen py-6 px-4 sm:py-10">
      {/* Skip link for accessibility */}
      <a href="#main-form" className="skip-link">
        Skip to main content
      </a>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto"
      >
        {!isResultsPage && <Header />}
        
        <div 
          id="main-form"
          className="glass-card rounded-3xl shadow-xl p-6 sm:p-8 md:p-10 relative overflow-hidden border border-white/50"
        >
          {/* Decorative gradient */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-hot-500 via-cold-500 to-hot-500 animate-gradient" style={{ backgroundSize: '200% 100%' }} />
          
          {!isResultsPage && (
            <>
              <ProgressBar />
              <StepIndicator />
            </>
          )}
          
          <SwipeHandler>
            <StepContainer>
              {children}
            </StepContainer>
          </SwipeHandler>
          
          {!isResultsPage && (
            <NavigationButtons onSubmit={onSubmit} />
          )}
        </div>
        
        {/* Gamification elements */}
        {!isResultsPage && (
          <>
            {/* ProfileStrength is now integrated into Header */}
            <MotivationalMessage />
          </>
        )}
      </motion.div>
      
      {/* Global overlays */}
      <MilestonePopup />
      <AchievementToast />
    </div>
  );
}

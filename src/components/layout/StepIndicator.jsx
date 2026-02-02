import { motion } from 'framer-motion';
import { useFormNavigation } from '../../hooks/useFormNavigation';

const stepInfo = [
  { number: 1, title: 'About You', icon: '👤' },
  { number: 2, title: 'Your Dreams', icon: '🎯' },
  { number: 3, title: 'Reality Check', icon: '💰' },
  { number: 4, title: 'Academics', icon: '📚' },
  { number: 5, title: 'Your Story', icon: '⭐' },
  { number: 6, title: 'Contact', icon: '📧' },
];

export default function StepIndicator() {
  const { currentStep, totalSteps, goToStep } = useFormNavigation();
  
  return (
    <div className="w-full max-w-3xl mx-auto mb-8">
      {/* Desktop view */}
      <div className="hidden md:flex items-center justify-between">
        {stepInfo.map((step, index) => {
          const isCompleted = currentStep > step.number;
          const isCurrent = currentStep === step.number;
          const isClickable = currentStep > step.number;
          
          return (
            <div key={step.number} className="flex items-center flex-1 last:flex-none">
              {/* Step circle */}
              <motion.button
                onClick={() => isClickable && goToStep(step.number)}
                disabled={!isClickable}
                className={`relative flex flex-col items-center group ${isClickable ? 'cursor-pointer' : 'cursor-default'}`}
                whileHover={isClickable ? { scale: 1.05 } : {}}
                whileTap={isClickable ? { scale: 0.95 } : {}}
              >
                <motion.div
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold transition-all duration-300
                    ${isCompleted 
                      ? 'bg-gradient-to-br from-primary-500 to-purple-500 text-white shadow-lg' 
                      : isCurrent 
                        ? 'bg-white border-4 border-primary-500 text-primary-600 shadow-lg' 
                        : 'bg-gray-100 border-2 border-gray-300 text-gray-400'
                    }`}
                  animate={isCurrent ? {
                    boxShadow: ['0 0 0 0 rgba(99, 102, 241, 0.4)', '0 0 0 10px rgba(99, 102, 241, 0)', '0 0 0 0 rgba(99, 102, 241, 0)'],
                  } : {}}
                  transition={isCurrent ? { duration: 2, repeat: Infinity } : {}}
                >
                  {isCompleted ? (
                    <motion.svg
                      className="w-6 h-6"
                      viewBox="0 0 20 20"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 500 }}
                    >
                      <motion.path
                        d="M5 10l3 3 7-7"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.svg>
                  ) : (
                    <span>{step.icon}</span>
                  )}
                </motion.div>
                
                {/* Step label */}
                <span className={`mt-2 text-xs font-medium transition-colors
                  ${isCurrent ? 'text-primary-600' : isCompleted ? 'text-gray-600' : 'text-gray-400'}`}>
                  {step.title}
                </span>
              </motion.button>
              
              {/* Connector line */}
              {index < stepInfo.length - 1 && (
                <div className="flex-1 h-1 mx-3 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary-500 to-purple-500"
                    initial={{ width: 0 }}
                    animate={{ width: isCompleted ? '100%' : '0%' }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      {/* Mobile view - simplified */}
      <div className="md:hidden">
        <div className="flex items-center justify-center gap-2 mb-3">
          {stepInfo.map((step) => {
            const isCompleted = currentStep > step.number;
            const isCurrent = currentStep === step.number;
            
            return (
              <motion.div
                key={step.number}
                className={`w-3 h-3 rounded-full transition-all duration-300
                  ${isCompleted 
                    ? 'bg-primary-500' 
                    : isCurrent 
                      ? 'bg-primary-500 scale-125' 
                      : 'bg-gray-300'
                  }`}
                animate={isCurrent ? {
                  scale: [1.25, 1.5, 1.25],
                } : {}}
                transition={isCurrent ? { duration: 1.5, repeat: Infinity } : {}}
              />
            );
          })}
        </div>
        <p className="text-center text-sm text-gray-600">
          <span className="font-semibold text-primary-600">Step {currentStep}</span>
          <span className="mx-2">·</span>
          <span>{stepInfo[currentStep - 1]?.title}</span>
        </p>
      </div>
    </div>
  );
}

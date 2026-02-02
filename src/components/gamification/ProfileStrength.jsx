import { motion } from 'framer-motion';
import { useFormContext } from '../../context/FormContext';
import { calculateProfileStrength } from '../../utils/calculateProgress';
import { useMemo } from 'react';

const strengthLevels = [
  { min: 0, label: 'Building...', color: 'gray', emoji: '🌱', bgColor: 'bg-gray-100' },
  { min: 20, label: 'Getting Started', color: 'yellow', emoji: '🌿', bgColor: 'bg-yellow-100' },
  { min: 40, label: 'Growing Strong', color: 'blue', emoji: '🌳', bgColor: 'bg-blue-100' },
  { min: 60, label: 'Impressive!', color: 'purple', emoji: '⭐', bgColor: 'bg-purple-100' },
  { min: 80, label: 'Outstanding!', color: 'pink', emoji: '🌟', bgColor: 'bg-pink-100' },
  { min: 95, label: 'Exceptional!', color: 'amber', emoji: '🏆', bgColor: 'bg-amber-100' },
];

export default function ProfileStrength() {
  const { state } = useFormContext();
  const strength = useMemo(() => calculateProfileStrength(state.answers), [state.answers]);
  
  const currentLevel = strengthLevels.filter((l) => strength >= l.min).pop() || strengthLevels[0];
  
  // Calculate circumference for circular progress
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (strength / 100) * circumference;
  
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5 }}
      className="fixed top-24 right-4 z-30 hidden lg:block"
    >
      <motion.div
        className={`${currentLevel.bgColor} rounded-2xl shadow-lg p-4 backdrop-blur-sm border border-white/20`}
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 400 }}
      >
        <div className="flex items-center gap-4">
          {/* Circular progress */}
          <div className="relative w-20 h-20">
            <svg className="w-20 h-20 transform -rotate-90">
              {/* Background circle */}
              <circle
                cx="40"
                cy="40"
                r={radius}
                stroke="currentColor"
                strokeWidth="6"
                fill="transparent"
                className="text-gray-200"
              />
              {/* Progress circle */}
              <motion.circle
                cx="40"
                cy="40"
                r={radius}
                stroke="currentColor"
                strokeWidth="6"
                fill="transparent"
                strokeLinecap="round"
                className={`text-${currentLevel.color}-500`}
                style={{
                  strokeDasharray: circumference,
                }}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: offset }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
            </svg>
            
            {/* Center emoji */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-3xl">{currentLevel.emoji}</span>
            </motion.div>
          </div>
          
          {/* Text */}
          <div>
            <p className="text-xs text-gray-500 font-medium">Profile Strength</p>
            <p className="text-lg font-bold text-gray-800">{currentLevel.label}</p>
            <motion.p
              className="text-2xl font-bold text-primary-600"
              key={strength}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
            >
              {strength}%
            </motion.p>
          </div>
        </div>
        
        {/* Tips */}
        {strength < 60 && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="text-xs text-gray-600 mt-3 pt-3 border-t border-gray-200"
          >
            💡 Answer more questions to strengthen your profile!
          </motion.p>
        )}
      </motion.div>
    </motion.div>
  );
}

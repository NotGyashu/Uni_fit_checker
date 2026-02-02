import { motion } from 'framer-motion';
import { GraduationCap, Users, TrendingUp } from 'lucide-react';
import { useFormContext } from '../../context/FormContext';
import { calculateProfileStrength } from '../../utils/calculateProgress';
import { useMemo } from 'react';

const strengthLevels = [
  { min: 0, label: 'Building', color: 'from-gray-400 to-gray-500' },
  { min: 20, label: 'Getting Started', color: 'from-yellow-400 to-yellow-500' },
  { min: 40, label: 'Growing', color: 'from-blue-400 to-blue-500' },
  { min: 60, label: 'Impressive', color: 'from-cold-400 to-cold-600' },
  { min: 80, label: 'Outstanding', color: 'from-cold-500 to-hot-500' },
  { min: 95, label: 'Exceptional', color: 'from-hot-500 to-hot-600' },
];

export default function Header() {
  const { state } = useFormContext();
  const strength = useMemo(() => calculateProfileStrength(state.answers), [state.answers]);
  const currentLevel = strengthLevels.filter((l) => strength >= l.min).pop() || strengthLevels[0];
  
  return (
    <header className="text-center mb-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-center gap-3 mb-2"
      >
        <motion.div 
          className="w-12 h-12 rounded-2xl bg-gradient-to-br from-hot-500 to-cold-600 flex items-center justify-center shadow-lg"
          animate={{ 
            rotate: [0, -5, 5, -5, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{ 
            duration: 3, 
            repeat: Infinity, 
            repeatDelay: 3 
          }}
        >
          <GraduationCap className="w-7 h-7 text-white" />
        </motion.div>
        <h1 className="text-2xl sm:text-3xl font-display font-bold">
          <span className="gradient-text">Uni Fit Checker</span>
        </h1>
      </motion.div>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-gray-600 text-sm sm:text-base font-body"
      >
        Find your perfect university match in minutes
      </motion.p>
      
      {/* Social proof and Profile Strength */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex flex-wrap items-center justify-center gap-3 mt-4"
      >
        {/* Social proof */}
        <div className="flex items-center gap-2 px-4 py-2 glass-card rounded-full border border-white/50">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4].map((i) => (
              <div 
                key={i} 
                className="w-6 h-6 rounded-full bg-gradient-to-br from-cold-300 to-hot-300 flex items-center justify-center text-xs border-2 border-white"
              >
                <Users className="w-3 h-3 text-white" />
              </div>
            ))}
          </div>
          <span className="text-sm text-gray-600 font-medium">10,847 matched</span>
        </div>
        
        {/* Profile Strength Indicator */}
        <motion.div 
          className="flex items-center gap-2 px-4 py-2 glass-card rounded-full border border-white/50"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="relative w-8 h-8">
            {/* Circular progress */}
            <svg className="w-8 h-8 transform -rotate-90">
              <defs>
                <linearGradient id="profileGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7c3aed" />
                  <stop offset="100%" stopColor="#ea580c" />
                </linearGradient>
              </defs>
              <circle
                cx="16"
                cy="16"
                r="14"
                stroke="currentColor"
                strokeWidth="3"
                fill="transparent"
                className="text-gray-200"
              />
              <motion.circle
                cx="16"
                cy="16"
                r="14"
                stroke="url(#profileGradient)"
                strokeWidth="3"
                fill="transparent"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 14}
                initial={{ strokeDashoffset: 2 * Math.PI * 14 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 14 * (1 - strength / 100) }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <TrendingUp className="w-3.5 h-3.5 text-cold-600" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 font-body leading-tight">Profile</span>
            <motion.span 
              className={`text-lg font-display font-bold bg-gradient-to-r ${currentLevel.color} bg-clip-text text-transparent`}
              key={strength}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
            >
              {strength}%
            </motion.span>
          </div>
        </motion.div>
      </motion.div>
    </header>
  );
}
